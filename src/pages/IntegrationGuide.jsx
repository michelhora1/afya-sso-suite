import { useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import {
  Copy, Check, ChevronDown, Shield, Globe, ArrowRight, Server,
  Bell, Info, AlertTriangle, CheckCircle2, XCircle, Smartphone,
  Lock, Code2
} from "lucide-react";

/* ── Reusable Components ─────────────────────────────────────── */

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

/* ── Data ─────────────────────────────────────────────────────── */

const INTEGRATION_METHODS = [
  {
    id: "widget",
    icon: Globe,
    title: "1. Widget SSO (embarcado via iframe)",
    badge: "Disponível",
    badgeColor: "emerald",
    desc: "A forma mais rápida de integrar. O Widget renderiza a tela de login dentro do seu produto, sem que o usuário perceba a transição. Login, OTP, esqueci minha senha e MFA — tudo incluso.",
    benefits: [
      "Integração em horas, não dias",
      "Zero responsabilidade sobre credenciais",
      "MFA, OTP e recuperação de senha inclusos automaticamente",
      "Branding customizável por aplicação (cores, logo, textos)",
      "Evolução contínua sem mudança no seu código",
    ],
    code: `<div id="sso-container"
     data-client-id="app_xxx"
     data-use-widget-callback>
</div>
<script src="https://sso.afya.com.br/auth/iframe-widget.js"></script>`,
    codeLang: "html",
    codeTitle: "Widget SSO — Integração HTML",
    note: "O Widget atual tem tamanho fixo. Estamos trabalhando em uma versão responsiva. Para mobile nativo, recomendamos o fluxo OIDC com Custom Tabs / ASWebAuthenticationSession.",
  },
  {
    id: "oidc",
    icon: ArrowRight,
    title: "2. OIDC Authorization Code + PKCE (redirect)",
    badge: "Disponível",
    badgeColor: "emerald",
    desc: "Redirect padrão OAuth2/OIDC para produtos que precisam de controle total da experiência pós-login. Ideal para apps nativos (iOS/Android) e SPAs.",
    benefits: [
      "PKCE obrigatório (proteção contra interceptação)",
      "O produto recebe tokens, nunca credenciais",
      "Scopes disponíveis: openid, profile, email",
      "Tokens seguem o padrão JWT com claims padrão OIDC",
    ],
    code: `GET https://sso.afya.com.br/auth/authorize?
    client_id=app_xxx&
    redirect_uri=https://produto.afya.com.br/callback&
    code_challenge=xxx&
    code_challenge_method=S256&
    scope=openid profile email&
    response_type=code`,
    codeLang: "http",
    codeTitle: "OIDC Authorization Request",
    note: null,
    extraCodes: [
      {
        title: "iOS — ASWebAuthenticationSession",
        language: "swift",
        code: `let session = ASWebAuthenticationSession(
    url: authURL,
    callbackURLScheme: "afya-produto",
    completionHandler: { callbackURL, error in
        // extrair authorization code do callbackURL
    }
)
session.prefersEphemeralWebBrowserSession = false
session.start()`,
      },
      {
        title: "Android — Custom Tabs",
        language: "kotlin",
        code: `val builder = CustomTabsIntent.Builder()
val customTabsIntent = builder.build()
customTabsIntent.launchUrl(context, Uri.parse(authURL))
// authorization code retorna via deep link registrado no AndroidManifest`,
      },
    ],
  },
  {
    id: "m2m",
    icon: Server,
    title: "3. API Administrativa M2M",
    badge: "Q3 2026",
    badgeColor: "blue",
    desc: "Para produtos que precisam gerenciar usuários (não autenticar). API Machine-to-Machine com Client Credentials Grant para criar, consultar e atualizar usuários programaticamente.",
    benefits: [
      "Autenticação via Client Credentials Grant (client_id + client_secret)",
      "Scopes granulares: users:read, users:create, users:update",
      "Filtro obrigatório por organização",
      "Rate limit dedicado",
      "Audit log com identificação do client",
    ],
    code: `POST /auth/token
    grant_type=client_credentials&
    client_id=app_xxx&
    client_secret=yyy&
    scope=users:read

GET /admin/api/v1/users?organization_id=org_xxx
    Authorization: Bearer <m2m_token>`,
    codeLang: "http",
    codeTitle: "API M2M — Exemplo de uso",
    note: "Em definição de backlog para entrega no Q3 2026. Se você tem essa necessidade, entre em contato com o time SSO.",
  },
  {
    id: "webhooks",
    icon: Bell,
    title: "4. Webhooks",
    badge: "Sob demanda",
    badgeColor: "purple",
    desc: "Para produtos que precisam reagir a eventos do SSO (criação, atualização ou desativação de usuários).",
    benefits: [
      "Notificação push quando eventos relevantes ocorrem",
      "Produto recebe apenas os dados necessários",
      "Assinatura HMAC para validação de autenticidade",
      "Retry automático com backoff exponencial",
    ],
    code: null,
    note: "Será construído sob demanda. Se o seu produto precisa de sincronização em tempo real, abra uma solicitação com o time.",
  },
];

const COMPARISON = [
  { aspect: "Quem vê a senha", widget: "Apenas o SSO", api: "SSO + produto" },
  { aspect: "Superfície de ataque", widget: "1 sistema", api: "N sistemas (cada produto)" },
  { aspect: "XSS no frontend do produto", widget: "Não captura senha", api: "Captura email + senha" },
  { aspect: "Log acidental de senha", widget: "Impossível", api: "Basta um console.log(req.body)" },
  { aspect: "Controle de MFA", widget: "SSO decide e exige", api: "Produto decide se pede" },
  { aspect: "Sessão centralizada", widget: "SSO gerencia (Redis, TTL)", api: "Fragmentada entre produtos" },
  { aspect: "Single logout", widget: "SSO revoga, todos encerram", api: "Produto pode ignorar" },
  { aspect: "LGPD — controlador", widget: "SSO (centralizado)", api: "SSO + cada produto" },
];

const FAQ_DATA = [
  {
    q: "Mas a gente roda mTLS entre todos os serviços. A senha vai criptografada de ponta a ponta. Qual é o risco?",
    a: "mTLS protege contra interceptação em trânsito — e é excelente nisso. Mas o risco de credenciais em API direta não é o trânsito. É o que acontece nas pontas: a senha em memória no processo do produto, em logs de error tracker (Sentry, Datadog, New Relic), em cache, em structured logging que não redactou corretamente. mTLS não protege contra XSS no frontend do produto capturando credenciais antes do envio. São vetores diferentes.",
  },
  {
    q: "Somos o mesmo grupo. Somos Afya. Vocês estão tratando a gente como terceiro.",
    a: "A arquitetura de segurança do SSO precisa funcionar independentemente de confiança organizacional. Se um único produto for comprometido — por uma dependência maliciosa no npm, por um XSS, por um erro humano — e esse produto tiver acesso a senhas, o incidente afeta 200.000+ usuários em todo o ecossistema. A separação não é falta de confiança, é contenção de danos por design.",
  },
  {
    q: "Se a Auth0 e o Keycloak têm Management API, por que vocês não podem?",
    a: "Podemos, e vamos. A API M2M com Client Credentials está planejada para o Q3 2026. Mas é importante notar: a Management API da Auth0 e a Admin REST API do Keycloak são APIs de gerenciamento, não de autenticação. Nenhuma delas permite que o client colete a senha do usuário. Estamos construindo exatamente o que eles oferecem.",
  },
  {
    q: "O widget de vocês tem tamanho fixo. No celular, a experiência é ruim.",
    a: "Concordamos. A limitação de responsividade do widget é um problema real que estamos endereçando. Enquanto a versão responsiva não está pronta, a alternativa para mobile nativo é o fluxo OIDC com Custom Tabs (Android) ou ASWebAuthenticationSession (iOS), que oferecem UX nativa sem expor credenciais.",
  },
  {
    q: "A gente precisa de dados por eventos. Polling não escala.",
    a: "Concordamos também. Webhooks são a resposta certa para esse cenário, e estão no roadmap. Se você tem essa necessidade agora, entre em contato para priorizarmos juntos.",
  },
  {
    q: "Eu tenho prazo. Se não tiver API, vou montar auth local.",
    a: "Entendemos a pressão. Mas um auth local que depois precisa ser migrado cria dívida técnica significativa, duplica a gestão de identidade e fragmenta a experiência do usuário. A integração via Widget ou OIDC PKCE leva horas a poucos dias. Estamos disponíveis para fazer pair programming na integração e acelerar ao máximo.",
  },
];

const DECISION_MATRIX = [
  { need: "Usuários fazem login no meu produto", solution: "Widget SSO ou OIDC + PKCE", status: "Disponível", color: "emerald" },
  { need: "Login em app mobile nativo", solution: "OIDC + PKCE com Custom Tabs / ASWebAuth", status: "Disponível", color: "emerald" },
  { need: "Criar/consultar/atualizar usuários via código", solution: "API M2M com Client Credentials", status: "Q3 2026", color: "blue" },
  { need: "Ser notificado quando algo muda no SSO", solution: "Webhooks", status: "Sob demanda", color: "purple" },
  { need: "Coletar email e senha no meu formulário", solution: "Não suportado — usar Widget ou OIDC", status: "---", color: "red" },
  { need: "Autenticar server-side sem redirect", solution: "Não suportado — usar Widget ou OIDC", status: "---", color: "red" },
];

const BADGE_COLORS = {
  emerald: "bg-emerald-500/10 text-emerald-400",
  blue: "bg-blue-500/10 text-blue-400",
  purple: "bg-purple-500/10 text-purple-400",
  red: "bg-red-500/10 text-red-400",
};

/* ── Component ────────────────────────────────────────────────── */

export default function IntegrationGuide() {
  const [openFaq, setOpenFaq] = useState(new Set());
  const [expandedMethods, setExpandedMethods] = useState(new Set(["widget"]));

  const toggleFaq = (idx) => {
    setOpenFaq(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const toggleMethod = (id) => {
    setExpandedMethods(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-4">
          <span className="badge-new text-white">Novo</span>
          <span className="text-xs text-slate-400">Guia atualizado em Mar 2026</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Guia de Integração</h1>
        <p className="text-slate-400 max-w-2xl">
          Modelo de autenticação, formas de integração, racionalidade de segurança e decisões de design do SSO Afya — tudo que o time técnico precisa saber.
        </p>
      </div>

      {/* Auth Model */}
      <div className="bento-card p-5 sm:p-6 animate-slide-up-delayed">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-4 h-4 text-blue-400" />
          <h2 className="text-base font-semibold text-white">Modelo de Autenticação</h2>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed mb-4">
          O SSO opera como <strong className="text-slate-200">provedor de identidade centralizado (IdP)</strong> para todo o ecossistema — mais de 200.000 usuários ativos em dezenas de produtos. O modelo segue o padrão <strong className="text-blue-400">OpenID Connect (OIDC)</strong> com Authorization Code Flow + PKCE, o mesmo adotado por Auth0, Okta, Google Identity, Azure AD e Keycloak.
        </p>
        <Alert type="info">
          <strong>Nenhum produto coleta ou manipula credenciais de usuário.</strong> O login acontece nas telas controladas pelo SSO (via Widget embarcado ou redirect OIDC), e o produto recebe apenas tokens.
        </Alert>
        <div className="mt-4">
          <CodeBlock
            title="Fluxo de Autenticação — Visão Geral"
            language="text"
            code={`Produto              SSO (Widget / Redirect)         BLH API
  |                         |                           |
  |  redirect / iframe --->|                           |
  |                         |  authorize ------------->|
  |                         |  login (senha fica aqui) >|
  |                         |<-- authorization_code     |
  |<-- redirect com code    |                           |
  |                                                     |
  |  token exchange (code + PKCE) -------------------->|
  |<---- access_token + id_token + refresh_token        |`}
          />
        </div>
      </div>

      {/* Integration Methods */}
      <div className="space-y-3 animate-slide-up-delayed-2">
        <div className="flex items-center gap-2 mb-1">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <h2 className="text-lg font-semibold text-white">Formas de Integração</h2>
        </div>

        {INTEGRATION_METHODS.map(method => {
          const isOpen = expandedMethods.has(method.id);
          return (
            <div key={method.id} className="bento-card overflow-hidden">
              <button
                onClick={() => toggleMethod(method.id)}
                className="w-full flex items-center gap-3 px-5 py-4 text-left"
              >
                <method.icon className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span className="text-sm font-semibold text-white flex-1">{method.title}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${BADGE_COLORS[method.badgeColor]}`}>
                  {method.badge}
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>

              <div className={`accordion-content ${isOpen ? "open" : ""}`}>
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 pt-0 space-y-4">
                    <p className="text-sm text-slate-400 leading-relaxed">{method.desc}</p>

                    {/* Benefits */}
                    <div className="grid sm:grid-cols-2 gap-1.5">
                      {method.benefits.map(b => (
                        <div key={b} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* Code */}
                    {method.code && (
                      <CodeBlock code={method.code} language={method.codeLang} title={method.codeTitle} />
                    )}

                    {/* Extra codes (mobile examples) */}
                    {method.extraCodes && (
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-slate-300">Para apps mobile nativos:</p>
                        {method.extraCodes.map(ec => (
                          <CodeBlock key={ec.title} code={ec.code} language={ec.language} title={ec.title} />
                        ))}
                      </div>
                    )}

                    {/* Note */}
                    {method.note && (
                      <Alert type="warning">{method.note}</Alert>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Why No Direct Endpoints */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-red-400" />
          <h2 className="text-lg font-semibold text-white">Por que Não Oferecemos Endpoints de Autenticação Direta</h2>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          Sabemos que pode parecer mais simples ter um <code className="text-xs text-blue-400 font-mono">POST /auth/login</code> que recebe email e senha e retorna tokens. Mas essa abordagem viola princípios fundamentais de segurança de identidade. O IdP deve ser o único a interagir com credenciais do usuário — norma definida pelo OAuth2 e reforçada pelo OIDC.
        </p>

        {/* Comparison table */}
        <div className="bento-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Aspecto</th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-emerald-400 uppercase tracking-wider">Com Widget / OIDC</th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-red-400 uppercase tracking-wider">Com API direta</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={i} className="table-row border-b border-white/[0.03] last:border-0">
                    <td className="px-5 py-3 text-slate-400 font-medium">{row.aspect}</td>
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-1.5 text-emerald-400 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {row.widget}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="flex items-center gap-1.5 text-red-400 text-xs">
                        <XCircle className="w-3.5 h-3.5" />
                        {row.api}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ROPC note */}
        <Alert type="warning">
          <strong>Sobre o ROPC (Resource Owner Password Credentials):</strong> o próprio RFC 6749 o classifica com restrição "SHOULD NOT be used", e o draft do OAuth 2.1 remove o ROPC completamente da especificação. Adotar um flow que está sendo descontinuado não é uma decisão sustentável.
        </Alert>

        {/* Industry */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {["Auth0", "Okta", "Google", "Azure AD", "Keycloak"].map(name => (
            <div key={name} className="glass p-3 rounded-lg text-center">
              <span className="text-xs font-semibold text-slate-200">{name}</span>
              <p className="text-[10px] text-emerald-400 mt-0.5">OIDC/OAuth2 apenas</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-1">
          <Info className="w-4 h-4 text-amber-400" />
          <h2 className="text-lg font-semibold text-white">Perguntas Frequentes</h2>
          <span className="text-[10px] text-slate-600">{FAQ_DATA.length}</span>
        </div>

        {FAQ_DATA.map((item, idx) => {
          const isOpen = openFaq.has(idx);
          return (
            <div key={idx} className="bento-card overflow-hidden">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between px-5 py-3.5 text-left"
              >
                <span className="text-sm font-medium text-slate-200 pr-4">"{item.q}"</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`accordion-content ${isOpen ? "open" : ""}`}>
                <div className="overflow-hidden">
                  <div className="px-5 pb-4 pt-0">
                    <p className="text-sm text-slate-400 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Decision Matrix */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Matriz de Decisão Rápida</h2>
        <div className="bento-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Sua necessidade</th>
                  <th className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Solução recomendada</th>
                  <th className="px-5 py-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Disponibilidade</th>
                </tr>
              </thead>
              <tbody>
                {DECISION_MATRIX.map((row, i) => (
                  <tr key={i} className="table-row border-b border-white/[0.03] last:border-0">
                    <td className="px-5 py-3 text-slate-300">{row.need}</td>
                    <td className="px-5 py-3 text-slate-400">{row.solution}</td>
                    <td className="px-5 py-3 text-center">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${BADGE_COLORS[row.color]}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-xs text-slate-600 text-center pt-4">Documento atualizado em março de 2026.</p>
    </div>
  );
}
