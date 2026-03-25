import { useState } from "react";
import { CheckCircle2, ArrowRight, ArrowDown } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Usuário acessa um produto Afya",
    subtitle: "WhiteBook, Medcel, iClinic, Portal ou Afya One",
    desc: "O profissional de saúde clica em \"Entrar\" em qualquer produto do ecossistema. O produto redireciona automaticamente para o SSO.",
    visual: "redirect",
    detail: "O produto envia client_id, redirect_uri e code_challenge (PKCE) para o SSO.",
    color: "#3b82f6",
  },
  {
    number: "02",
    title: "Tela de login centralizada",
    subtitle: "Uma única tela para todo o ecossistema",
    desc: "O SSO exibe a tela de login com o branding do produto de origem (cores, logo, carousel). O usuário digita seu email ou CPF.",
    visual: "login-screen",
    detail: "A tela é personalizada por produto via API de branding. Widget embarcável também disponível.",
    color: "#ce0058",
  },
  {
    number: "03",
    title: "Identificacao do usuario",
    subtitle: "Resolucao inteligente de identidade",
    desc: "O sistema busca o email/CPF no Cadastro Unico. Se encontra, mostra campo de senha. Se nao encontra, direciona para criacao de conta.",
    visual: "identify",
    detail: "Cascata de matching: CPF (perfeito) → Email+CPF → dados complementares.",
    extra: "Ao navegar do produto A para o produto B, o sistema checa automaticamente se o usuario possui todos os campos obrigatorios do produto de destino. Caso nao tenha, solicita apenas os dados faltantes.",
    color: "#8b5cf6",
  },
  {
    number: "04",
    title: "Autenticação",
    subtitle: "Senha, OTP ou login social",
    desc: "O usuário se autentica pelo método disponível. Afya One usa apenas OTP (passwordless). Outros produtos aceitam senha ou login social.",
    visual: "auth",
    detail: "Métodos: Senha unificada, OTP (email/SMS/ligação), Login social (Google, Apple).",
    color: "#10b981",
  },
  {
    number: "05",
    title: "Sessão criada e redirecionamento",
    subtitle: "Tokens JWT seguros emitidos",
    desc: "Após autenticação bem-sucedida, o SSO emite tokens JWT (access, id, refresh) e redireciona o usuário de volta ao produto com acesso liberado.",
    visual: "tokens",
    detail: "Access Token (1h), Refresh Token (30d), ID Token com claims do usuário. JWT RS256.",
    color: "#f59e0b",
  },
  {
    number: "06",
    title: "Acesso cross-product sem re-login",
    subtitle: "Single Sign-On em ação",
    desc: "Se o usuário acessar outro produto Afya enquanto a sessão estiver ativa, o SSO detecta a sessão existente e libera acesso imediatamente, sem pedir login novamente.",
    visual: "sso",
    detail: "Sessão gerenciada via cookie seguro + Redis. TTL configurável por produto.",
    color: "#06b6d4",
  },
];

function StepVisual({ type, color }) {
  const visuals = {
    "redirect": (
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {["WhiteBook", "Medcel", "iClinic"].map((name, i) => (
          <div key={name} className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[rgba(26,26,26,0.08)] flex items-center justify-center text-xs font-bold text-[#49494d] shadow-sm">
              {name.charAt(0)}
            </div>
            {i < 2 && <span className="text-[#69656c] text-xs">ou</span>}
          </div>
        ))}
        <ArrowRight className="w-5 h-5 text-[#ce0058] mx-2" />
        <div className="w-14 h-14 rounded-2xl bg-[#ce0058]/10 border border-[#ce0058]/20 flex items-center justify-center text-sm font-bold text-[#ce0058] shadow-sm">
          SSO
        </div>
      </div>
    ),
    "login-screen": (
      <div className="w-full max-w-[280px] mx-auto bg-white rounded-2xl border border-[rgba(26,26,26,0.08)] p-5 shadow-sm">
        <div className="text-center mb-4">
          <div className="w-8 h-3 bg-[#ce0058] rounded mx-auto mb-2" />
          <p className="text-xs font-bold text-[#1a1a1a]">Bem-vindo</p>
        </div>
        <div className="h-9 rounded-full border border-[rgba(26,26,26,0.12)] flex items-center px-3 mb-3">
          <span className="text-[10px] text-[#69656c]">Email ou CPF</span>
        </div>
        <div className="h-9 rounded-full bg-[#ce0058] flex items-center justify-center">
          <span className="text-[10px] font-bold text-white">Continuar</span>
        </div>
      </div>
    ),
    "identify": (
      <div className="flex items-center justify-center gap-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#10b981]/10 flex items-center justify-center mb-2 mx-auto">
            <CheckCircle2 className="w-7 h-7 text-[#10b981]" />
          </div>
          <p className="text-[11px] font-bold text-[#10b981]">Encontrado</p>
          <p className="text-[10px] text-[#69656c]">→ Pedir senha</p>
        </div>
        <div className="w-px h-16 bg-[rgba(26,26,26,0.08)]" />
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#3b82f6]/10 flex items-center justify-center mb-2 mx-auto">
            <span className="text-xl">➕</span>
          </div>
          <p className="text-[11px] font-bold text-[#3b82f6]">Novo</p>
          <p className="text-[10px] text-[#69656c]">→ Criar conta</p>
        </div>
      </div>
    ),
    "auth": (
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {[
          { label: "Senha", emoji: "🔑", note: "Unificada" },
          { label: "OTP", emoji: "📱", note: "Email/SMS" },
          { label: "Social", emoji: "🌐", note: "Google/Apple" },
        ].map(m => (
          <div key={m.label} className="w-20 bg-white rounded-2xl border border-[rgba(26,26,26,0.08)] p-3 text-center shadow-sm">
            <span className="text-lg block mb-1">{m.emoji}</span>
            <p className="text-[11px] font-bold text-[#1a1a1a]">{m.label}</p>
            <p className="text-[9px] text-[#69656c]">{m.note}</p>
          </div>
        ))}
      </div>
    ),
    "tokens": (
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {[
          { name: "Access Token", ttl: "1 hora", color: "#3b82f6" },
          { name: "ID Token", ttl: "Claims", color: "#8b5cf6" },
          { name: "Refresh Token", ttl: "30 dias", color: "#10b981" },
        ].map(t => (
          <div key={t.name} className="bg-white rounded-2xl border border-[rgba(26,26,26,0.08)] p-3 text-center shadow-sm min-w-[85px]">
            <div className="w-8 h-8 rounded-lg mx-auto mb-1.5 flex items-center justify-center text-[10px] font-bold text-white" style={{ background: t.color }}>
              JWT
            </div>
            <p className="text-[10px] font-bold text-[#1a1a1a]">{t.name}</p>
            <p className="text-[9px] text-[#69656c]">{t.ttl}</p>
          </div>
        ))}
      </div>
    ),
    "sso": (
      <div className="flex items-center justify-center gap-2">
        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 flex items-center justify-center text-sm">✅</div>
          <p className="text-[9px] text-[#69656c]">WhiteBook</p>
        </div>
        <ArrowRight className="w-4 h-4 text-[#ce0058]" />
        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 flex items-center justify-center text-sm">✅</div>
          <p className="text-[9px] text-[#69656c]">Medcel</p>
        </div>
        <ArrowRight className="w-4 h-4 text-[#ce0058]" />
        <div className="flex flex-col items-center gap-1">
          <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 flex items-center justify-center text-sm">✅</div>
          <p className="text-[9px] text-[#69656c]">iClinic</p>
        </div>
        <div className="ml-3 pl-3 border-l border-[rgba(26,26,26,0.08)]">
          <p className="text-[10px] font-bold text-[#10b981]">Sem re-login!</p>
          <p className="text-[9px] text-[#69656c]">Sessão compartilhada</p>
        </div>
      </div>
    ),
  };
  return visuals[type] || null;
}

/* ── Sequence Diagram SVG ──────────────────────────────────── */
function SequenceDiagram() {
  return (
    <div className="w-full overflow-x-auto py-4">
      <svg viewBox="0 0 800 400" className="w-full min-w-[600px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrPink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ce0058" fillOpacity="0.7"/>
          </marker>
        </defs>

        {/* Actors */}
        {[
          { x: 100, label: "Usuário", sub: "Médico / Estudante", color: "#3b82f6" },
          { x: 320, label: "Produto Afya", sub: "WhiteBook, Medcel...", color: "#49494d" },
          { x: 540, label: "SSO", sub: "Autenticação", color: "#ce0058" },
          { x: 720, label: "Cadastro Único", sub: "Identidade", color: "#8b5cf6" },
        ].map((a, i) => (
          <g key={i}>
            <rect x={a.x - 55} y="10" width="110" height="42" rx="21" fill={a.color} fillOpacity="0.08" stroke={a.color} strokeWidth="1.5" strokeOpacity="0.3"/>
            <text x={a.x} y="30" textAnchor="middle" fill={a.color} fontSize="11" fontWeight="700">{a.label}</text>
            <text x={a.x} y="44" textAnchor="middle" fill="#69656c" fontSize="8">{a.sub}</text>
            <line x1={a.x} y1="52" x2={a.x} y2="380" stroke={a.color} strokeWidth="1" strokeOpacity="0.1" strokeDasharray="4 4"/>
          </g>
        ))}

        {/* Steps */}
        {[
          { y: 80, from: 100, to: 320, label: "1. Clica em \"Entrar\"", color: "#1a1a1a" },
          { y: 120, from: 320, to: 540, label: "2. Redireciona → SSO (client_id + PKCE)", color: "#ce0058" },
          { y: 160, from: 540, to: 720, label: "3. Busca usuário no Cadastro Único", color: "#8b5cf6" },
          { y: 200, from: 720, to: 540, label: "4. Retorna dados do Afya ID", color: "#8b5cf6" },
          { y: 240, from: 540, to: 100, label: "5. Exibe tela de login com branding", color: "#ce0058" },
          { y: 280, from: 100, to: 540, label: "6. Envia credenciais (senha/OTP)", color: "#1a1a1a" },
          { y: 320, from: 540, to: 320, label: "7. Emite tokens JWT + redireciona", color: "#10b981" },
          { y: 360, from: 320, to: 100, label: "8. Acesso liberado ao produto ✅", color: "#10b981" },
        ].map((s, i) => (
          <g key={i}>
            <line x1={s.from} y1={s.y} x2={s.to} y2={s.y} stroke={s.color} strokeWidth="1.5" strokeOpacity="0.5" markerEnd="url(#arrPink)"/>
            <text x={(s.from + s.to) / 2} y={s.y - 6} textAnchor="middle" fill={s.color} fontSize="9" fontWeight="600">{s.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function LoginJourney() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-[12px] font-bold text-[#ce0058] tracking-wide uppercase mb-3 block">Jornada do Usuário</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-4">
            Como funciona o <span className="text-[#ce0058]">Login</span>
          </h1>
          <p className="text-lg text-[#49494d] leading-relaxed">
            Do clique em "Entrar" até o acesso liberado — cada etapa do fluxo de autenticação explicada
            de forma simples e visual.
          </p>
        </div>
      </section>

      {/* Step-by-step Journey */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-16">
        <div className="max-w-4xl mx-auto space-y-6">
          {STEPS.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Connector */}
              {i < STEPS.length - 1 && (
                <div className="absolute left-6 top-full w-0.5 h-6 bg-gradient-to-b from-[rgba(26,26,26,0.08)] to-transparent z-0" />
              )}

              <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] hover:shadow-xl hover:shadow-black/5 transition-all duration-300 overflow-hidden">
                <div className="flex flex-col lg:flex-row">
                  {/* Left: Text */}
                  <div className="flex-1 p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold text-white" style={{ background: step.color }}>
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#1a1a1a]">{step.title}</h3>
                        <p className="text-xs font-medium text-[#69656c]">{step.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#49494d] leading-relaxed mb-4">{step.desc}</p>
                    <div className="flex items-start gap-2 px-4 py-3 rounded-2xl bg-[rgba(26,26,26,0.02)] border border-[rgba(26,26,26,0.04)]">
                      <span className="text-xs">💡</span>
                      <p className="text-xs text-[#69656c] leading-relaxed">{step.detail}</p>
                    </div>
                    {step.extra && (
                      <div className="flex items-start gap-2 px-4 py-3 rounded-2xl bg-[#8b5cf6]/5 border border-[#8b5cf6]/10 mt-3">
                        <span className="text-xs">🔄</span>
                        <p className="text-xs text-[#49494d] leading-relaxed">{step.extra}</p>
                      </div>
                    )}
                  </div>

                  {/* Right: Visual */}
                  <div className="lg:w-[340px] flex-shrink-0 bg-[#fafafa] border-t lg:border-t-0 lg:border-l border-[rgba(26,26,26,0.04)] p-6 flex items-center justify-center">
                    <StepVisual type={step.visual} color={step.color} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sequence Diagram */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">Diagrama de Sequência</h2>
          <p className="text-sm text-[#69656c] text-center mb-8">Visão técnica de alto nível do fluxo completo de autenticação.</p>
          <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-4 sm:p-8">
            <SequenceDiagram />
          </div>
        </div>
      </section>

      {/* Key Points */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6 text-center">Pontos-chave para C-Level</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { title: "Experiência unificada", desc: "Médicos e estudantes fazem login uma vez e acessam tudo. Reduz atrito e aumenta engagement.", icon: "🎯" },
            { title: "Segurança corporativa", desc: "PKCE, JWT RS256, MFA, rate limiting e audit trail completo. Conformidade LGPD nativa.", icon: "🛡️" },
            { title: "Redução de custos", desc: "Times de produto não precisam construir autenticação. Widget pronto reduz meses de trabalho para dias.", icon: "💰" },
            { title: "Dados consolidados", desc: "Visão única de quem são os usuários Afya: quantos médicos, estudantes, de quais especialidades.", icon: "📊" },
            { title: "Base para Afya One", desc: "Sem SSO e Cadastro Único, a estratégia Afya One de plataforma unificada não é viável.", icon: "🏗️" },
            { title: "Escalável", desc: "Arquitetura pronta para integrar novos produtos sem mudança de infraestrutura. Plug and play.", icon: "🚀" },
          ].map(point => (
            <div key={point.title} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5">
              <span className="text-xl mb-2 block">{point.icon}</span>
              <h3 className="text-sm font-bold text-[#1a1a1a] mb-1">{point.title}</h3>
              <p className="text-xs text-[#69656c] leading-relaxed">{point.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
