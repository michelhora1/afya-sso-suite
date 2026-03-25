import { useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { ChevronDown, Lock, Globe, Search } from "lucide-react";

const API_GROUPS = [
  {
    name: "Autenticação",
    prefix: "/auth",
    color: "blue",
    endpoints: [
      { method: "POST", path: "/auth/login", desc: "Login com senha + PKCE", auth: false,
        request: `{ "identifier": "user@email.com", "password": "***", "authorization_id": "abc123" }`,
        response: `{ "success": true, "redirectTo": "https://app.afya.com/callback?code=xyz" }` },
      { method: "POST", path: "/auth/token", desc: "Trocar código OAuth2 por tokens", auth: false,
        request: `{ "grant_type": "authorization_code", "code": "xyz", "code_verifier": "pkce...", "client_id": "app_id", "redirect_uri": "https://..." }`,
        response: `{ "access_token": "eyJ...", "id_token": "eyJ...", "refresh_token": "rt_...", "token_type": "Bearer", "expires_in": 3600 }` },
      { method: "GET", path: "/auth/authorize", desc: "Iniciar fluxo OIDC (redirect)", auth: false },
      { method: "POST", path: "/auth/logout", desc: "Encerrar sessão / revogar token", auth: true },
      { method: "GET", path: "/auth/userinfo", desc: "Obter claims do usuário (OIDC)", auth: true,
        response: `{ "sub": "afya_id_123", "email": "user@email.com", "name": "João Silva", "phone_number": "+5511999...", "picture": "https://..." }` },
      { method: "POST", path: "/auth/revoke", desc: "Revogar access/refresh token", auth: true },
      { method: "POST", path: "/auth/introspect", desc: "Verificar validade do token", auth: true },
      { method: "GET", path: "/auth/check-session", desc: "Verificar sessão ativa + branding", auth: false },
      { method: "POST", path: "/auth/forgot-password", desc: "Iniciar recuperação de senha", auth: false },
      { method: "POST", path: "/auth/reset-password", desc: "Redefinir senha com código", auth: false },
      { method: "POST", path: "/auth/sign-in/verification-code", desc: "Solicitar OTP para login", auth: false },
      { method: "POST", path: "/auth/sign-in/verification-code/verify", desc: "Verificar código OTP", auth: false },
    ],
  },
  {
    name: "Well-Known",
    prefix: "/.well-known",
    color: "emerald",
    endpoints: [
      { method: "GET", path: "/.well-known/jwks.json", desc: "Chaves públicas JWT (JWKS)", auth: false },
      { method: "GET", path: "/.well-known/openid-configuration", desc: "Metadados OIDC (endpoints, scopes)", auth: false },
    ],
  },
  {
    name: "Registro",
    prefix: "/register",
    color: "cyan",
    endpoints: [
      { method: "GET", path: "/register/accounts?q={identifier}", desc: "Buscar contas por email/CPF", auth: false,
        response: `{ "exists": true, "accounts": [{ "id": "...", "email": "user@email.com", "phone": "+55..." }] }` },
      { method: "GET", path: "/register/registration-info", desc: "Config de registro por app (grupos/campos)", auth: false },
      { method: "POST", path: "/register", desc: "Criar nova conta (retorna Afya ID)", auth: false },
      { method: "POST", path: "/register/flow", desc: "Persistir etapa parcial do registro", auth: false },
    ],
  },
  {
    name: "Account Center",
    prefix: "/account-center",
    color: "purple",
    endpoints: [
      { method: "GET", path: "/account-center/profile", desc: "Obter perfil do usuário", auth: true },
      { method: "PATCH", path: "/account-center/profile", desc: "Atualizar perfil", auth: true },
      { method: "POST", path: "/account-center/profile/avatar", desc: "Upload de avatar", auth: true },
      { method: "GET", path: "/account-center/emails", desc: "Listar emails do usuário", auth: true },
      { method: "POST", path: "/account-center/emails", desc: "Adicionar novo email", auth: true },
      { method: "PUT", path: "/account-center/emails/primary", desc: "Definir email primário", auth: true },
      { method: "GET", path: "/account-center/phones", desc: "Listar telefones", auth: true },
      { method: "POST", path: "/account-center/security/change-password", desc: "Alterar senha", auth: true },
      { method: "GET", path: "/account-center/sessions", desc: "Listar sessões ativas", auth: true },
      { method: "POST", path: "/account-center/sessions/revoke-all", desc: "Revogar todas as sessões", auth: true },
      { method: "GET", path: "/account-center/documents/cpf", desc: "Obter CPF", auth: true },
      { method: "GET", path: "/account-center/documents/rg", desc: "Obter RG", auth: true },
      { method: "GET", path: "/account-center/organizations", desc: "Listar organizações do usuário", auth: true },
      { method: "GET", path: "/account-center/activity", desc: "Logs de atividade", auth: true },
    ],
  },
  {
    name: "Console Admin",
    prefix: "/console",
    color: "amber",
    endpoints: [
      { method: "GET", path: "/console/applications", desc: "Listar aplicações OAuth", auth: true },
      { method: "POST", path: "/console/applications", desc: "Criar nova aplicação", auth: true },
      { method: "GET", path: "/console/audit-logs", desc: "Consultar logs de auditoria", auth: true },
      { method: "GET", path: "/console/organizations", desc: "Listar organizações", auth: true },
      { method: "POST", path: "/console/organizations", desc: "Criar organização", auth: true },
      { method: "GET", path: "/console/sessions", desc: "Gerenciar sessões (admin)", auth: true },
      { method: "POST", path: "/console/impersonation", desc: "Impersonar usuário", auth: true },
      { method: "GET", path: "/console/reports", desc: "Relatórios (DAU, tokens, etc.)", auth: true },
    ],
  },
];

const METHOD_COLORS = {
  GET: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  POST: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  PUT: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  PATCH: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  DELETE: "bg-red-500/15 text-red-400 border-red-500/20",
};

function EndpointRow({ ep }) {
  const [open, setOpen] = useState(false);
  const hasDetails = ep.request || ep.response;

  return (
    <div className="border-b border-white/[0.03] last:border-0">
      <button
        onClick={() => hasDetails && setOpen(!open)}
        className={`w-full flex items-center gap-3 px-4 py-3 text-left table-row ${hasDetails ? "cursor-pointer" : "cursor-default"}`}
      >
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${METHOD_COLORS[ep.method]} font-mono min-w-[52px] text-center`}>
          {ep.method}
        </span>
        <code className="text-xs text-slate-300 font-mono flex-1 min-w-0 truncate">{ep.path}</code>
        <span className="text-xs text-slate-500 hidden sm:block flex-shrink-0 max-w-[200px] truncate">{ep.desc}</span>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {ep.auth ? <Lock className="w-3 h-3 text-amber-500" /> : <Globe className="w-3 h-3 text-emerald-500" />}
          {hasDetails && <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} />}
        </div>
      </button>
      {open && hasDetails && (
        <div className="px-4 pb-4 space-y-2">
          <p className="text-xs text-slate-400">{ep.desc}</p>
          {ep.request && (
            <div>
              <span className="text-[10px] font-semibold text-slate-500 uppercase">Corpo da Requisicao</span>
              <SyntaxHighlighter language="json" style={nightOwl} customStyle={{ margin: 0, padding: "10px", background: "rgba(15,23,42,0.5)", borderRadius: "8px", fontSize: "11px", border: "1px solid rgba(51,65,85,0.3)" }}>
                {ep.request}
              </SyntaxHighlighter>
            </div>
          )}
          {ep.response && (
            <div>
              <span className="text-[10px] font-semibold text-slate-500 uppercase">Resposta</span>
              <SyntaxHighlighter language="json" style={nightOwl} customStyle={{ margin: 0, padding: "10px", background: "rgba(15,23,42,0.5)", borderRadius: "8px", fontSize: "11px", border: "1px solid rgba(51,65,85,0.3)" }}>
                {ep.response}
              </SyntaxHighlighter>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ApiReference() {
  const [filter, setFilter] = useState("");
  const [expandedGroups, setExpandedGroups] = useState(new Set(API_GROUPS.map(g => g.name)));

  const toggleGroup = (name) => {
    setExpandedGroups(prev => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  const totalEndpoints = API_GROUPS.reduce((sum, g) => sum + g.endpoints.length, 0);

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Guia de APIs</h1>
        <p className="text-slate-400">
          {totalEndpoints} endpoints documentados. Autenticação via Bearer JWT ou Session Cookie.
        </p>
      </div>

      {/* Auth Info */}
      <div className="grid sm:grid-cols-2 gap-3 animate-slide-up-delayed">
        <div className="bento-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-semibold text-white">Endpoints Públicos</span>
          </div>
          <p className="text-xs text-slate-400">
            Não requerem autenticação. Usados para login, registro, well-known e verificação de sessão.
          </p>
        </div>
        <div className="bento-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-white">Endpoints Protegidos</span>
          </div>
          <p className="text-xs text-slate-400">
            Requerem <code className="text-blue-400">Authorization: Bearer &lt;token&gt;</code> ou session cookie válido.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative animate-slide-up-delayed">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Filtrar endpoints... (ex: /auth/login, POST, token)"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-blue-500/30 transition-colors"
        />
      </div>

      {/* Endpoint Groups */}
      <div className="space-y-4 animate-slide-up-delayed-2">
        {API_GROUPS.map(group => {
          const filteredEndpoints = filter
            ? group.endpoints.filter(ep =>
                ep.path.toLowerCase().includes(filter.toLowerCase()) ||
                ep.method.toLowerCase().includes(filter.toLowerCase()) ||
                ep.desc.toLowerCase().includes(filter.toLowerCase())
              )
            : group.endpoints;

          if (filter && filteredEndpoints.length === 0) return null;

          return (
            <div key={group.name} className="bento-card overflow-hidden">
              <button
                onClick={() => toggleGroup(group.name)}
                className="w-full flex items-center justify-between px-5 py-3.5 text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full bg-${group.color}-400`} />
                  <span className="text-sm font-semibold text-white">{group.name}</span>
                  <code className="text-[10px] text-slate-500 font-mono">{group.prefix}</code>
                  <span className="text-[10px] text-slate-600 font-medium">{filteredEndpoints.length} endpoints</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${expandedGroups.has(group.name) ? "rotate-180" : ""}`} />
              </button>
              {expandedGroups.has(group.name) && (
                <div className="border-t border-white/[0.04]">
                  {filteredEndpoints.map((ep, i) => <EndpointRow key={i} ep={ep} />)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Error Codes */}
      <div className="bento-card p-5">
        <h2 className="text-base font-semibold text-white mb-4">Erros Comuns</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500">Código</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500">Situação</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500">O que fazer</th>
              </tr>
            </thead>
            <tbody>
              {[
                { code: "400", label: "Requisicao Invalida", action: "Verifique o corpo da requisição e parâmetros obrigatórios" },
                { code: "401", label: "Nao Autorizado", action: "Token expirado ou inválido — faça refresh ou re-login" },
                { code: "403", label: "Sem Permissao", action: "Sem permissão para esta operação — verifique scopes/roles" },
                { code: "404", label: "Nao Encontrado", action: "Recurso não existe — verifique o ID ou path" },
                { code: "409", label: "Conflito", action: "Email/CPF já registrado — trate RegistrationConflictErrorDto" },
                { code: "429", label: "Too Many Requests", action: "Rate limit atingido (5/min login, 100/min global) — aguarde" },
              ].map(err => (
                <tr key={err.code} className="border-b border-white/[0.03] table-row">
                  <td className="py-2 px-3"><code className="text-xs text-red-400 font-mono font-bold">{err.code}</code></td>
                  <td className="py-2 px-3 text-xs text-slate-300">{err.label}</td>
                  <td className="py-2 px-3 text-xs text-slate-400">{err.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
