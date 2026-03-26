import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function ArchitectureDiagram() {
  return (
    <div className="w-full overflow-x-auto py-4">
      <svg viewBox="0 0 860 560" className="w-full min-w-[640px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Layer labels */}
        <text x="20" y="30" fill="#69656c" fontSize="9" fontWeight="700" letterSpacing="0.1em">USUÁRIOS</text>
        <text x="20" y="140" fill="#69656c" fontSize="9" fontWeight="700" letterSpacing="0.1em">INTERFACE</text>
        <text x="20" y="280" fill="#69656c" fontSize="9" fontWeight="700" letterSpacing="0.1em">NEGÓCIO</text>
        <text x="20" y="420" fill="#69656c" fontSize="9" fontWeight="700" letterSpacing="0.1em">DADOS</text>

        {/* Users */}
        {[
          { x: 150, label: "Médicos", emoji: "🩺" },
          { x: 350, label: "Estudantes", emoji: "🎓" },
          { x: 550, label: "Outros profissionais", emoji: "💼" },
          { x: 750, label: "Administradores", emoji: "⚙️" },
        ].map((u, i) => (
          <g key={i}>
            <rect x={u.x - 55} y="42" width="110" height="40" rx="20" fill="#ce0058" fillOpacity="0.06" stroke="#ce0058" strokeWidth="1" strokeOpacity="0.2"/>
            <text x={u.x} y="62" textAnchor="middle" fill="#1a1a1a" fontSize="10" fontWeight="600">{u.emoji} {u.label}</text>
          </g>
        ))}

        {/* Lines users → interface */}
        {[150, 350, 550].map((x, i) => (
          <line key={i} x1={x} y1="82" x2={350} y2="150" stroke="rgba(206,0,88,0.1)" strokeWidth="1"/>
        ))}
        <line x1={750} y1="82" x2={700} y2="150" stroke="rgba(206,0,88,0.1)" strokeWidth="1"/>

        {/* Interface Layer */}
        {[
          { x: 150, w: 200, label: "SSO Frontend", sub: "Login · Registro · Recuperação", color: "#ce0058" },
          { x: 400, w: 150, label: "Widget SSO", sub: "iframe embarcável", color: "#3b82f6" },
          { x: 600, w: 200, label: "Console Admin (Nexus)", sub: "Gestão e monitoramento", color: "#8b5cf6" },
        ].map((item, i) => (
          <g key={i}>
            <rect x={item.x - item.w/2} y="150" width={item.w} height="50" rx="25" fill={item.color} fillOpacity="0.06" stroke={item.color} strokeWidth="1.5" strokeOpacity="0.3"/>
            <text x={item.x} y="172" textAnchor="middle" fill={item.color} fontSize="11" fontWeight="700">{item.label}</text>
            <text x={item.x} y="188" textAnchor="middle" fill="#69656c" fontSize="8">{item.sub}</text>
          </g>
        ))}

        {/* Lines interface → business */}
        {[150, 400, 600].map((x, i) => (
          <line key={i} x1={x} y1="200" x2={430} y2="290" stroke="rgba(206,0,88,0.15)" strokeWidth="1.5" strokeDasharray="6 3"/>
        ))}

        {/* Business Layer - BLH */}
        <rect x="230" y="290" width="400" height="70" rx="35" fill="#ce0058" fillOpacity="0.06" stroke="#ce0058" strokeWidth="2" strokeOpacity="0.3"/>
        <text x="430" y="320" textAnchor="middle" fill="#ce0058" fontSize="14" fontWeight="700">Business Logic Hub (BLH)</text>
        <text x="430" y="340" textAnchor="middle" fill="#69656c" fontSize="9">OIDC · OAuth 2.0 · PKCE · JWT RS256 · MFA · Audit Trail</text>

        {/* Data Layer */}
        {[
          { x: 100, label: "Logto", sub: "Identity Provider", color: "#f59e0b" },
          { x: 280, label: "PostgreSQL", sub: "Dados + Prisma", color: "#3b82f6" },
          { x: 430, label: "Redis", sub: "Sessions + Cache", color: "#ef4444" },
          { x: 580, label: "AWS S3", sub: "Arquivos", color: "#f59e0b" },
          { x: 750, label: "SES / SNS", sub: "Email · SMS", color: "#10b981" },
        ].map((item, i) => (
          <g key={i}>
            <rect x={item.x - 60} y="430" width="120" height="44" rx="22" fill={item.color} fillOpacity="0.06" stroke={item.color} strokeWidth="1" strokeOpacity="0.25"/>
            <text x={item.x} y="450" textAnchor="middle" fill={item.color} fontSize="10" fontWeight="600">{item.label}</text>
            <text x={item.x} y="464" textAnchor="middle" fill="#69656c" fontSize="8">{item.sub}</text>
            <line x1={item.x} y1="360" x2={item.x} y2="430" stroke={item.color} strokeWidth="1" strokeOpacity="0.12" strokeDasharray="4 3"/>
          </g>
        ))}

        {/* External */}
        <rect x="200" y="510" width="140" height="36" rx="18" fill="#f59e0b" fillOpacity="0.04" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 3"/>
        <text x="270" y="532" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="600">VUC (MDM)</text>

        <rect x="380" y="510" width="120" height="36" rx="18" fill="#8b5cf6" fillOpacity="0.04" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 3"/>
        <text x="440" y="532" textAnchor="middle" fill="#8b5cf6" fontSize="9" fontWeight="600">Salesforce</text>

        <rect x="540" y="510" width="120" height="36" rx="18" fill="#10b981" fillOpacity="0.04" stroke="#10b981" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 3"/>
        <text x="600" y="532" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">Braze / CDP</text>
      </svg>
    </div>
  );
}

export default function UserArchitecture() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-[12px] font-bold text-[#8b5cf6] tracking-wide uppercase mb-3 block">Visão Técnica</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-4">
            <span className="text-[#ce0058]">Arquitetura</span> Técnica
          </h1>
          <p className="text-lg text-[#49494d] leading-relaxed">
            Visão de alto nível da arquitetura do sistema, stack tecnológica e plano de evolução.
          </p>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-16">
        <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 sm:p-10">
          <h2 className="text-xl font-bold text-[#1a1a1a] text-center mb-2">Arquitetura Geral</h2>
          <p className="text-sm text-[#69656c] text-center mb-6">Do usuário até a infraestrutura — 4 camadas do sistema.</p>
          <ArchitectureDiagram />
        </div>
      </section>

      {/* Tech Stack (simplified) */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-8 text-center">Stack Tecnológica</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { title: "Frontend", items: ["React 19", "TypeScript", "Chakra UI", "Zustand"], color: "#ce0058" },
              { title: "Backend (BLH)", items: ["NestJS", "Prisma ORM", "PostgreSQL", "Redis"], color: "#3b82f6" },
              { title: "Segurança", items: ["OIDC / OAuth 2.0", "PKCE + JWT RS256", "MFA (OTP)", "Rate Limiting"], color: "#10b981" },
              { title: "Cloud", items: ["AWS S3 (arquivos)", "AWS SES (email)", "AWS SNS (SMS)", "OpenTelemetry"], color: "#8b5cf6" },
            ].map(stack => (
              <div key={stack.title} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6">
                <h3 className="text-sm font-bold mb-4" style={{ color: stack.color }}>{stack.title}</h3>
                <div className="space-y-2.5">
                  {stack.items.map(item => (
                    <div key={item} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: stack.color, opacity: 0.5 }} />
                      <span className="text-sm text-[#49494d]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <div className="grid sm:grid-cols-2 gap-4">
          <NavLink
            to="/user/roadmap"
            className="group flex items-center justify-between bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-xl hover:shadow-black/5 hover:border-[#ce0058]/15 transition-all duration-300"
          >
            <div>
              <h3 className="text-base font-bold text-[#1a1a1a] group-hover:text-[#ce0058] transition-colors">Roadmap Completo</h3>
              <p className="text-xs text-[#69656c]">Evolução planejada do SSO & Cadastro Único</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#69656c] group-hover:text-[#ce0058] transition-all" />
          </NavLink>
          <NavLink
            to="/"
            className="group flex items-center justify-between bg-gradient-to-r from-[#1a1a1a] to-[#2d2d2d] rounded-3xl p-6 hover:shadow-xl transition-all duration-300"
          >
            <div>
              <h3 className="text-base font-bold text-white">Portal do Desenvolvedor</h3>
              <p className="text-xs text-white/50">APIs, endpoints, código e guias técnicos</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white transition-all" />
          </NavLink>
        </div>
      </section>
    </div>
  );
}
