import { useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { CheckCircle2, Circle, Copy, Check, ExternalLink, AlertTriangle, Info } from "lucide-react";

function CodeBlock({ code, language = "javascript", title }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block overflow-hidden">
      {title && (
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-700/50">
          <span className="text-xs font-medium text-slate-400">{title}</span>
          <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors">
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copiado!" : "Copiar"}
          </button>
        </div>
      )}
      <SyntaxHighlighter
        language={language}
        style={nightOwl}
        customStyle={{
          margin: 0, padding: "16px", background: "transparent",
          fontSize: "12px", lineHeight: "1.6",
        }}
        wrapLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

function Alert({ type = "info", children }) {
  const styles = {
    info: { bg: "bg-blue-500/5", border: "border-blue-500/20", icon: Info, iconColor: "text-blue-400" },
    warning: { bg: "bg-amber-500/5", border: "border-amber-500/20", icon: AlertTriangle, iconColor: "text-amber-400" },
  };
  const s = styles[type];
  return (
    <div className={`flex gap-3 p-4 rounded-xl ${s.bg} border ${s.border}`}>
      <s.icon className={`w-4 h-4 ${s.iconColor} flex-shrink-0 mt-0.5`} />
      <div className="text-sm text-slate-300 leading-relaxed">{children}</div>
    </div>
  );
}

const STEPS = [
  {
    title: "1. Solicitar credenciais da aplicação",
    content: (
      <div className="space-y-3">
        <p className="text-sm text-slate-400">Entre em contato com o time de Foundation para registrar sua aplicação no SSO e obter as credenciais OAuth2:</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {[
            { label: "client_id", desc: "Identificador único da sua aplicação" },
            { label: "client_secret", desc: "Segredo (apenas para apps server-side)" },
            { label: "redirect_uri", desc: "URL de callback após autenticação" },
            { label: "application_type", desc: "SPA, Native, Traditional, M2M, SAML" },
          ].map(item => (
            <div key={item.label} className="glass p-3 rounded-lg">
              <code className="text-xs text-blue-400 font-mono">{item.label}</code>
              <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
        <Alert type="info">
          A integração <strong>não é self-service</strong>. Cada produto precisa de configuração específica (branding, campos de registro, experiência). Fale com o time Foundation.
        </Alert>
      </div>
    ),
  },
  {
    title: "2. Configurar ambiente de desenvolvimento",
    content: (
      <div className="space-y-3">
        <p className="text-sm text-slate-400">Configure as URLs do ambiente de desenvolvimento:</p>
        <CodeBlock language="bash" title=".env" code={`# SSO Development Environment
AFYA_SSO_ISSUER=https://identity-api.develop.afya.systems
AFYA_SSO_CLIENT_ID=seu_client_id_aqui
AFYA_SSO_REDIRECT_URI=http://localhost:3000/callback
AFYA_SSO_LOGOUT_URI=http://localhost:3000

# Well-Known Endpoints
# JWKS: \${AFYA_SSO_ISSUER}/.well-known/jwks.json
# OIDC Config: \${AFYA_SSO_ISSUER}/.well-known/openid-configuration`} />
        <div className="grid sm:grid-cols-3 gap-2">
          {[
            { env: "Desenvolvimento", url: "identity-api.develop.afya.systems", status: "active" },
            { env: "Homologacao", url: "identity-api.staging.afya.systems", status: "active" },
            { env: "Producao", url: "identity-api.afya.systems", status: "active" },
          ].map(e => (
            <div key={e.env} className="glass p-3 rounded-lg">
              <div className="flex items-center gap-1.5 mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold text-slate-200">{e.env}</span>
              </div>
              <code className="text-[10px] text-slate-500 font-mono break-all">{e.url}</code>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "3. Implementar Authorization Code Flow + PKCE",
    content: (
      <div className="space-y-3">
        <p className="text-sm text-slate-400">O fluxo padrão usa PKCE (Proof Key for Code Exchange). Veja um exemplo completo:</p>
        <CodeBlock title="sso-integration.js — Iniciar Login" code={`// 1. Gerar PKCE code_verifier e code_challenge
function generatePKCE() {
  const verifier = crypto.randomUUID() + crypto.randomUUID();
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);

  return crypto.subtle.digest('SHA-256', data).then(hash => {
    const challenge = btoa(String.fromCharCode(...new Uint8Array(hash)))
      .replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
    return { verifier, challenge };
  });
}

// 2. Redirecionar para SSO
async function startLogin() {
  const { verifier, challenge } = await generatePKCE();
  sessionStorage.setItem('pkce_verifier', verifier);

  const params = new URLSearchParams({
    client_id: process.env.AFYA_SSO_CLIENT_ID,
    redirect_uri: process.env.AFYA_SSO_REDIRECT_URI,
    response_type: 'code',
    scope: 'openid profile email',
    code_challenge: challenge,
    code_challenge_method: 'S256',
  });

  window.location.href =
    \`\${process.env.AFYA_SSO_ISSUER}/auth/authorize?\${params}\`;
}`} />
        <CodeBlock title="callback.js — Trocar código por tokens" code={`// 3. No callback, trocar authorization_code por tokens
async function handleCallback() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const verifier = sessionStorage.getItem('pkce_verifier');

  const response = await fetch(
    \`\${process.env.AFYA_SSO_ISSUER}/auth/token\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'authorization_code',
      code,
      redirect_uri: process.env.AFYA_SSO_REDIRECT_URI,
      client_id: process.env.AFYA_SSO_CLIENT_ID,
      code_verifier: verifier,
    }),
  });

  const { access_token, id_token, refresh_token } =
    await response.json();

  // Armazenar tokens de forma segura
  sessionStorage.setItem('access_token', access_token);
  sessionStorage.setItem('refresh_token', refresh_token);
}`} />
      </div>
    ),
  },
  {
    title: "4. Validar tokens JWT via JWKS",
    content: (
      <div className="space-y-3">
        <p className="text-sm text-slate-400">Valide os tokens usando as chaves públicas do JWKS endpoint:</p>
        <CodeBlock title="validate-token.js" code={`// Validar JWT usando jose (recomendado)
import { createRemoteJWKSet, jwtVerify } from 'jose';

const JWKS = createRemoteJWKSet(
  new URL(\`\${process.env.AFYA_SSO_ISSUER}/.well-known/jwks.json\`)
);

async function validateToken(token) {
  const { payload } = await jwtVerify(token, JWKS, {
    issuer: process.env.AFYA_SSO_ISSUER,
    algorithms: ['RS256'],
  });

  return payload; // { sub, email, name, ... }
}`} />
        <Alert type="warning">
          <strong>Importante:</strong> Os tokens usam RS256 (chaves assimétricas). Nunca valide tokens no frontend —
          sempre no backend usando o JWKS endpoint público.
        </Alert>
      </div>
    ),
  },
  {
    title: "5. Integrar via Widget (alternativa)",
    content: (
      <div className="space-y-3">
        <p className="text-sm text-slate-400">Para integração mais rápida, use o widget SSO embarcável via iframe:</p>
        <CodeBlock title="widget-integration.html" language="html" code={`<!-- Carregar o widget SSO -->
<script src="https://identity-api.develop.afya.systems/auth/iframe-widget.js"></script>

<div id="sso-widget-container"></div>

<script>
  // O widget renderiza dentro do container
  // Autenticação acontece via postMessage
  window.addEventListener('message', (event) => {
    if (event.data.type === 'sso-auth-success') {
      const { access_token, id_token } = event.data;
      // Processar tokens...
    }
  });
</script>`} />
        <div className="grid sm:grid-cols-2 gap-2">
          <div className="glass p-3 rounded-lg">
            <span className="text-xs font-semibold text-emerald-400">Vantagens do Widget</span>
            <ul className="text-xs text-slate-400 mt-1.5 space-y-1">
              <li>• Sem precisar construir tela de login</li>
              <li>• Branding customizável por produto</li>
              <li>• Mantido pelo time Foundation</li>
            </ul>
          </div>
          <div className="glass p-3 rounded-lg">
            <span className="text-xs font-semibold text-amber-400">Considerações</span>
            <ul className="text-xs text-slate-400 mt-1.5 space-y-1">
              <li>• Requer configuração prévia</li>
              <li>• Comunicação via postMessage</li>
              <li>• Registrar redirect_uri no backend</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "6. Implementar logout e refresh",
    content: (
      <div className="space-y-3">
        <CodeBlock title="session-management.js" code={`// Refresh token
async function refreshToken() {
  const response = await fetch(
    \`\${process.env.AFYA_SSO_ISSUER}/auth/token\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'refresh_token',
      refresh_token: sessionStorage.getItem('refresh_token'),
      client_id: process.env.AFYA_SSO_CLIENT_ID,
    }),
  });
  const tokens = await response.json();
  sessionStorage.setItem('access_token', tokens.access_token);
}

// Logout
async function logout() {
  await fetch(\`\${process.env.AFYA_SSO_ISSUER}/auth/logout\`, {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${sessionStorage.getItem('access_token')}\`,
    },
  });
  sessionStorage.clear();
  window.location.href = '/';
}`} />
      </div>
    ),
  },
];

export default function GettingStarted() {
  const [completed, setCompleted] = useState(new Set());

  const toggle = (idx) => {
    setCompleted(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-4">
          <span className="badge-new text-white">Novo</span>
          <span className="text-xs text-slate-400">Guia atualizado em Mar 2026</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Como Começar</h1>
        <p className="text-slate-400">Guia passo a passo para integrar o SSO da Afya no seu produto.</p>
      </div>

      {/* Prerequisites */}
      <div className="bento-card p-5 animate-slide-up-delayed">
        <h2 className="text-base font-semibold text-white mb-3">Pré-requisitos</h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {[
            "Produto registrado no console admin (Nexus)",
            "client_id e redirect_uri configurados",
            "Ambiente HTTPS (obrigatório para PKCE em produção)",
            "Biblioteca JWT no backend (jose, jsonwebtoken, etc.)",
          ].map(req => (
            <div key={req} className="flex items-start gap-2 text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
              <span>{req}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4 animate-slide-up-delayed-2">
        {STEPS.map((step, idx) => (
          <div key={idx} className="bento-card overflow-hidden">
            <button
              onClick={() => toggle(idx)}
              className="w-full flex items-center gap-3 px-5 py-4 text-left"
            >
              {completed.has(idx) ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-slate-600 flex-shrink-0" />
              )}
              <span className={`text-sm font-semibold ${completed.has(idx) ? "text-emerald-400 line-through" : "text-white"}`}>
                {step.title}
              </span>
            </button>
            <div className="px-5 pb-5 pt-0">
              {step.content}
            </div>
          </div>
        ))}
      </div>

      {/* Next Steps */}
      <div className="bento-card p-5">
        <h2 className="text-base font-semibold text-white mb-3">Próximos Passos</h2>
        <div className="grid sm:grid-cols-3 gap-2">
          {[
            { label: "Referência de APIs", href: "/api", desc: "Explore todos os endpoints" },
            { label: "FAQ Técnico", href: "/faq", desc: "Dúvidas frequentes" },
            { label: "Contato do Time", href: "/team", desc: "Suporte e dúvidas" },
          ].map(link => (
            <a key={link.href} href={link.href} className="glass p-3 rounded-lg hover:bg-white/[0.04] transition-colors group">
              <span className="text-sm font-medium text-blue-400 group-hover:text-blue-300">{link.label}</span>
              <p className="text-xs text-slate-500 mt-0.5">{link.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
