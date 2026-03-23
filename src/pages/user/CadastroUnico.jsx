import { ArrowRight, CheckCircle2 } from "lucide-react";

const IDENTITY_CASCADE = [
  { level: "1º", match: "CPF", desc: "Match perfeito — CPF encontrado na base", confidence: "100%", color: "#10b981" },
  { level: "2º", match: "Email + CPF", desc: "Email encontrado, confirmado pelo CPF", confidence: "95%", color: "#3b82f6" },
  { level: "3º", match: "Dados complementares", desc: "Telefone, nome e nascimento cruzados", confidence: "80%", color: "#f59e0b" },
  { level: "4º", match: "Confirmação do usuário", desc: "Sistema pergunta: \"Você é esta pessoa?\"", confidence: "Manual", color: "#8b5cf6" },
];

const PROFILE_TYPES = [
  {
    type: "Médico",
    emoji: "🩺",
    fields: ["Nome completo", "CRM", "UF do CRM", "Especialidade principal"],
    subtitle: "Com o CRM, liberamos acesso a conteúdos e recursos médicos exclusivos.",
    color: "#ce0058",
  },
  {
    type: "Estudante de Medicina",
    emoji: "🎓",
    fields: ["Nome completo", "Ano previsto de formação"],
    subtitle: "Com seus dados, personalizamos seus estudos para cada fase da faculdade.",
    color: "#3b82f6",
  },
  {
    type: "Outras Áreas",
    emoji: "💼",
    fields: ["Nome completo", "Área de atuação"],
    subtitle: "Com seus dados, criamos uma experiência personalizada para o seu perfil profissional.",
    color: "#8b5cf6",
  },
];

function RegistrationFlowDiagram() {
  const steps = [
    { label: "Email/CPF", sub: "Identificação", emoji: "📧", color: "#3b82f6" },
    { label: "Tipo de Perfil", sub: "Médico, Estudante...", emoji: "👤", color: "#8b5cf6" },
    { label: "Dados do Perfil", sub: "Campos por tipo", emoji: "📋", color: "#ce0058" },
    { label: "Verificação", sub: "OTP email/SMS", emoji: "🔐", color: "#f59e0b" },
    { label: "Afya ID Criado", sub: "Acesso liberado!", emoji: "✅", color: "#10b981" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center gap-3">
          <div className="flex flex-col items-center text-center min-w-[90px]">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-2 bg-white border border-[rgba(26,26,26,0.06)] shadow-sm" style={{ borderColor: `${step.color}20` }}>
              {step.emoji}
            </div>
            <p className="text-[11px] font-bold text-[#1a1a1a]">{step.label}</p>
            <p className="text-[9px] text-[#69656c]">{step.sub}</p>
          </div>
          {i < steps.length - 1 && (
            <ArrowRight className="w-4 h-4 text-[rgba(26,26,26,0.2)] flex-shrink-0 hidden sm:block" />
          )}
        </div>
      ))}
    </div>
  );
}

function AfyaIdDiagram() {
  return (
    <div className="w-full overflow-x-auto py-4">
      <svg viewBox="0 0 700 350" className="w-full min-w-[500px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Center: Afya ID */}
        <circle cx="350" cy="175" r="55" fill="#ce0058" fillOpacity="0.08" stroke="#ce0058" strokeWidth="2" strokeOpacity="0.3"/>
        <text x="350" y="168" textAnchor="middle" fill="#ce0058" fontSize="14" fontWeight="700">Afya ID</text>
        <text x="350" y="186" textAnchor="middle" fill="#ce0058" fontSize="9" fontWeight="500">Identidade Única</text>

        {/* Satellite: Emails */}
        <circle cx="150" cy="80" r="38" fill="#3b82f6" fillOpacity="0.06" stroke="#3b82f6" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="150" y="76" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="600">Emails</text>
        <text x="150" y="90" textAnchor="middle" fill="#69656c" fontSize="8">email1, email2...</text>
        <line x1="188" y1="96" x2="298" y2="158" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>

        {/* Satellite: CPFs */}
        <circle cx="550" cy="80" r="38" fill="#8b5cf6" fillOpacity="0.06" stroke="#8b5cf6" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="550" y="76" textAnchor="middle" fill="#8b5cf6" fontSize="10" fontWeight="600">CPF</text>
        <text x="550" y="90" textAnchor="middle" fill="#69656c" fontSize="8">Documento único</text>
        <line x1="512" y1="96" x2="402" y2="158" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>

        {/* Satellite: Telefones */}
        <circle cx="130" cy="260" r="38" fill="#10b981" fillOpacity="0.06" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="130" y="256" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="600">Telefones</text>
        <text x="130" y="270" textAnchor="middle" fill="#69656c" fontSize="8">+55 11 9...</text>
        <line x1="166" y1="244" x2="300" y2="192" stroke="#10b981" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>

        {/* Satellite: CRM */}
        <circle cx="350" cy="320" r="38" fill="#f59e0b" fillOpacity="0.06" stroke="#f59e0b" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="350" y="316" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="600">CRM</text>
        <text x="350" y="330" textAnchor="middle" fill="#69656c" fontSize="8">Registro médico</text>
        <line x1="350" y1="282" x2="350" y2="230" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>

        {/* Satellite: Produtos */}
        <circle cx="570" cy="260" r="38" fill="#ce0058" fillOpacity="0.06" stroke="#ce0058" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="570" y="256" textAnchor="middle" fill="#ce0058" fontSize="10" fontWeight="600">Produtos</text>
        <text x="570" y="270" textAnchor="middle" fill="#69656c" fontSize="8">WB, Medcel, iC...</text>
        <line x1="534" y1="244" x2="400" y2="192" stroke="#ce0058" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>
      </svg>
    </div>
  );
}

export default function CadastroUnico() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-[12px] font-bold text-[#8b5cf6] tracking-wide uppercase mb-3 block">Identidade Unificada</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-4">
            <span className="text-[#ce0058]">Cadastro Único</span>
            <br />& Afya ID
          </h1>
          <p className="text-lg text-[#49494d] leading-relaxed">
            Como transformamos milhões de cadastros fragmentados em <strong className="text-[#1a1a1a]">uma identidade
            unificada</strong> para cada profissional de saúde — o Afya ID.
          </p>
        </div>
      </section>

      {/* Afya ID Diagram */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-16">
        <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 sm:p-10">
          <h2 className="text-xl font-bold text-[#1a1a1a] text-center mb-2">O que é o Afya ID?</h2>
          <p className="text-sm text-[#69656c] text-center mb-6 max-w-lg mx-auto">
            Um identificador único que agrega todos os dados de uma pessoa —
            emails, CPFs, telefones, CRM e registros de produtos — em um único perfil.
          </p>
          <AfyaIdDiagram />
        </div>
      </section>

      {/* Aggregation not Deduplication */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
              Agregação, não deduplicação
            </h2>
            <p className="text-center text-[#49494d] mb-10 max-w-xl mx-auto">
              O Cadastro Único <strong>não deleta registros duplicados</strong>. Ele agrega todos sob um único Afya ID,
              preservando o histórico e contexto de cada cadastro.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-red-100 p-6">
                <span className="text-lg mb-2 block">❌</span>
                <h3 className="text-base font-bold text-red-500 mb-2">Deduplicação tradicional</h3>
                <p className="text-sm text-[#69656c] leading-relaxed">
                  Deleta registros "duplicados", perdendo histórico e contexto.
                  Um médico com 2 clínicas perde um dos cadastros.
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-green-100 p-6">
                <span className="text-lg mb-2 block">✅</span>
                <h3 className="text-base font-bold text-[#10b981] mb-2">Agregação inteligente (Afya)</h3>
                <p className="text-sm text-[#69656c] leading-relaxed">
                  Vincula todos os registros a um Afya ID. O médico com 2 clínicas mantém ambos,
                  mas acessa tudo com um login.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Identity Resolution Cascade */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">
          Resolução de Identidade
        </h2>
        <p className="text-sm text-[#69656c] text-center mb-10 max-w-lg mx-auto">
          Como o sistema decide se um novo cadastro é uma pessoa já existente ou alguém novo.
        </p>

        <div className="max-w-3xl mx-auto space-y-4">
          {IDENTITY_CASCADE.map((item, i) => (
            <div key={item.level} className="flex items-start gap-4 bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 hover:shadow-lg hover:shadow-black/5 transition-all">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: item.color }}>
                {item.level}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-[#1a1a1a] mb-0.5">{item.match}</h3>
                <p className="text-sm text-[#69656c]">{item.desc}</p>
              </div>
              <div className="flex-shrink-0 text-right">
                <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: `${item.color}10`, color: item.color }}>
                  {item.confidence}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Flow */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">Jornada de Cadastro</h2>
          <p className="text-sm text-[#69656c] text-center mb-10 max-w-lg mx-auto">
            O fluxo de registro é dinâmico — os campos se adaptam ao tipo de perfil selecionado.
          </p>

          <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 sm:p-10 mb-8">
            <RegistrationFlowDiagram />
          </div>

          {/* Profile Variants */}
          <h3 className="text-lg font-bold text-[#1a1a1a] mb-4 text-center">Variações por Perfil</h3>
          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {PROFILE_TYPES.map(profile => (
              <div key={profile.type} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-lg hover:shadow-black/5 transition-all">
                <span className="text-3xl mb-3 block">{profile.emoji}</span>
                <h4 className="text-base font-bold mb-1" style={{ color: profile.color }}>{profile.type}</h4>
                <p className="text-xs text-[#69656c] mb-4 leading-relaxed">{profile.subtitle}</p>
                <div className="space-y-2">
                  {profile.fields.map(field => (
                    <div key={field} className="flex items-center gap-2">
                      <div className="w-full h-10 rounded-full border border-[rgba(26,26,26,0.1)] flex items-center px-4">
                        <span className="text-[11px] text-[#69656c]">{field}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-5 h-5 rounded-lg flex items-center justify-center" style={{ background: profile.color }}>
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-[10px] text-[#69656c]">Comunicações Afya</span>
                </div>
                <div className="mt-3 h-10 rounded-full bg-[#e3e1e1] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#69656c]">Criar conta</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6 text-center">Fontes de Dados</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { source: "Portal Afya", status: "Importado", color: "#10b981", icon: "✅" },
            { source: "MediCell", status: "Importado", color: "#10b981", icon: "✅" },
            { source: "WhiteBook", status: "Em importação", color: "#f59e0b", icon: "⏳" },
            { source: "VOOC (MDM)", status: "Golden Copy", color: "#8b5cf6", icon: "🏆" },
          ].map(s => (
            <div key={s.source} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 text-center">
              <span className="text-xl mb-2 block">{s.icon}</span>
              <h4 className="text-sm font-bold text-[#1a1a1a]">{s.source}</h4>
              <span className="text-[11px] font-semibold mt-1 inline-block px-2 py-0.5 rounded-full" style={{ background: `${s.color}10`, color: s.color }}>
                {s.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
