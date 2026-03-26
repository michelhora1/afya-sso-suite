import { ArrowRight } from "lucide-react";

const PRODUCTS = [
  { name: "Receita Pro", area: "Prescrição digital", audience: "Médicos", status: "integrated", team: "Time Receita Pro", desc: "Prescrição digital integrada ao ecossistema Afya.", version: "v1" },
  { name: "Marketplace", area: "Marketplace", audience: "Todos", status: "integrated", team: "Time Marketplace", desc: "Marketplace de produtos e serviços Afya.", version: "v1" },
  { name: "Afya One", area: "Plataforma unificada", audience: "Todos", status: "integrated", team: "Time Afya One", desc: "A plataforma unificada da Afya — principal produto estratégico.", version: "v2" },
  { name: "Portal Afya", area: "Conteúdo médico", audience: "Todos", status: "backlog", team: "Time Portal", desc: "Hub de conteúdo e notícias médicas por especialidade.", version: null },
  { name: "Medcel", area: "Residência médica", audience: "Estudantes", status: "backlog", team: "Time Medcel", desc: "Preparação para residência com metodologia PACE.", version: null },
  { name: "WhiteBook", area: "Decisão clínica", audience: "Médicos", status: "backlog", team: "Time WhiteBook", desc: "Solução #1 para decisões clínicas baseadas em evidências.", version: null },
  { name: "iClinic", area: "Gestão clínica", audience: "Médicos", status: "backlog", team: "Time iClinic", desc: "Software de gestão para clínicas e consultórios.", version: null },
  { name: "Afya Papers", area: "Títulos médicos", audience: "Médicos", status: "backlog", team: "Time Papers", desc: "Preparação para provas de títulos de especialidades.", version: null },
  { name: "Educação Médica", area: "Pós-graduação", audience: "Médicos", status: "backlog", team: "Time Edu", desc: "Maior pós-graduação médica do Brasil (ex-IPEMED).", version: null },
  { name: "Glic", area: "Saúde digital", audience: "Pacientes", status: "backlog", team: "Time Glic", desc: "App para diabetes, hipertensão e obesidade.", version: null },
  { name: "RX PRO", area: "Farmacêutico", audience: "Médicos", status: "backlog", team: "Time RX PRO", desc: "Canal entre laboratórios e médicos, amostras grátis.", version: null },
  { name: "Medical Harbour", area: "Educação global", audience: "Educadores", status: "backlog", team: "Time MH", desc: "Educação em saúde digital em 30+ países.", version: null },
  { name: "iClinic Pay", area: "Pagamentos", audience: "Gestores", status: "backlog", team: "Time iClinic Pay", desc: "Sistema de pagamentos integrado ao ecossistema.", version: null },
];

const STATUS_CONFIG = {
  integrated: { label: "Integrado", bg: "bg-[#10b981]", border: "border-[#10b981]/20", text: "text-white", barWidth: "100%" },
  integrating: { label: "Em integração", bg: "bg-[#3b82f6]", border: "border-[#3b82f6]/20", text: "text-white", barWidth: "60%" },
  importing: { label: "Importando dados", bg: "bg-[#f59e0b]", border: "border-[#f59e0b]/20", text: "text-white", barWidth: "40%" },
  planned: { label: "Planejado", bg: "bg-[#d4d4d8]", border: "border-[rgba(26,26,26,0.08)]", text: "text-[#69656c]", barWidth: "10%" },
  backlog: { label: "Backlog", bg: "bg-[#e5e5e5]", border: "border-[rgba(26,26,26,0.06)]", text: "text-[#9ca3af]", barWidth: "2%" },
};

function IntegrationDiagram() {
  return (
    <div className="w-full overflow-x-auto py-4">
      <svg viewBox="0 0 800 440" className="w-full min-w-[600px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Center Hub */}
        <rect x="310" y="180" width="180" height="80" rx="40" fill="#ce0058" fillOpacity="0.08" stroke="#ce0058" strokeWidth="2" strokeOpacity="0.4"/>
        <text x="400" y="214" textAnchor="middle" fill="#ce0058" fontSize="14" fontWeight="700">SSO & Cadastro</text>
        <text x="400" y="232" textAnchor="middle" fill="#ce0058" fontSize="10" fontWeight="500">Único</text>

        {/* Products around */}
        {[
          { x: 80, y: 20, name: "Receita Pro", color: "#10b981", status: "●" },
          { x: 250, y: 20, name: "Marketplace", color: "#10b981", status: "●" },
          { x: 520, y: 20, name: "Afya One", color: "#10b981", status: "●" },
          { x: 690, y: 40, name: "Portal", color: "#9ca3af", status: "○" },
          { x: 50, y: 130, name: "Medcel", color: "#9ca3af", status: "○" },
          { x: 720, y: 130, name: "WhiteBook", color: "#9ca3af", status: "○" },
          { x: 50, y: 270, name: "iClinic", color: "#9ca3af", status: "○" },
          { x: 720, y: 270, name: "Papers", color: "#9ca3af", status: "○" },
          { x: 80, y: 370, name: "Edu Médica", color: "#9ca3af", status: "○" },
          { x: 250, y: 390, name: "Glic", color: "#9ca3af", status: "○" },
          { x: 520, y: 390, name: "RX PRO", color: "#9ca3af", status: "○" },
          { x: 690, y: 370, name: "iClinic Pay", color: "#9ca3af", status: "○" },
          { x: 385, y: 390, name: "M. Harbour", color: "#9ca3af", status: "○" },
        ].map((p, i) => (
          <g key={i}>
            <line x1={p.x + 40} y1={p.y + 20} x2="400" y2="220" stroke={p.color} strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray={p.status === "●" ? "0" : "4 3"}/>
            <rect x={p.x} y={p.y} width="80" height="40" rx="20" fill={p.color} fillOpacity="0.08" stroke={p.color} strokeWidth="1.5" strokeOpacity="0.3"/>
            <text x={p.x + 40} y={p.y + 22} textAnchor="middle" fill={p.color === "#d4d4d8" ? "#69656c" : p.color} fontSize="10" fontWeight="600">{p.name}</text>
            <text x={p.x + 40} y={p.y + 34} textAnchor="middle" fill="#69656c" fontSize="8">{p.status}</text>
          </g>
        ))}

        {/* External systems */}
        <rect x="330" y="5" width="140" height="30" rx="15" fill="#f59e0b" fillOpacity="0.06" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>
        <text x="400" y="24" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="600">VUC (Golden Copy)</text>
        <line x1="400" y1="35" x2="400" y2="180" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 3"/>

        <rect x="310" y="405" width="180" height="30" rx="15" fill="#8b5cf6" fillOpacity="0.06" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>
        <text x="400" y="424" textAnchor="middle" fill="#8b5cf6" fontSize="9" fontWeight="600">Salesforce · Braze/CDP</text>
        <line x1="400" y1="260" x2="400" y2="405" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="4 3"/>
      </svg>
    </div>
  );
}

export default function Ecosystem() {
  const integrated = PRODUCTS.filter(p => p.status === "integrated").length;
  const total = PRODUCTS.length;

  return (
    <div>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-[12px] font-bold text-[#10b981] tracking-wide uppercase mb-3 block">Integrações</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-4">
            Ecossistema <span className="text-[#ce0058]">Afya</span>
          </h1>
          <p className="text-lg text-[#49494d] leading-relaxed">
            <strong className="text-[#1a1a1a]">{integrated} de {total} produtos</strong> já integrados ao SSO.
            Cada integração conecta mais profissionais de saúde a uma experiência unificada.
          </p>
        </div>
      </section>

      {/* Como aderir ao SSO — em destaque */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-16">
        <div className="bg-gradient-to-r from-[#ce0058]/5 to-[#3b82f6]/5 rounded-3xl border border-[#ce0058]/10 p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-2 text-center">Como aderir ao SSO</h2>
          <p className="text-sm text-[#69656c] text-center mb-8 max-w-lg mx-auto">
            O processo de adesão de um novo produto ao SSO & Cadastro Único.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { step: "1", title: "Kickoff", desc: "Reunião entre time Foundation e time do produto para alinhar requisitos e branding.", icon: "🤝" },
              { step: "2", title: "Configuração", desc: "Time Foundation registra a aplicação, configura branding, campos e redirect URIs.", icon: "⚙️" },
              { step: "3", title: "Integração", desc: "Time do produto implementa o Widget ou Authorization Code Flow + PKCE.", icon: "🔧" },
              { step: "4", title: "Go-Live", desc: "Testes em staging, migração de usuários (se necessário) e deploy em produção.", icon: "🚀" },
            ].map(s => (
              <div key={s.step} className="bg-white rounded-2xl border border-[rgba(26,26,26,0.06)] p-5 text-center shadow-sm">
                <span className="text-2xl mb-2 block">{s.icon}</span>
                <div className="w-7 h-7 rounded-full bg-[#ce0058] text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">{s.step}</div>
                <h3 className="text-sm font-bold text-[#1a1a1a] mb-1">{s.title}</h3>
                <p className="text-xs text-[#69656c] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Map */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-16">
        <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 sm:p-10">
          <h2 className="text-xl font-bold text-[#1a1a1a] text-center mb-2">Mapa de Integrações</h2>
          <p className="text-sm text-[#69656c] text-center mb-4">Todos os produtos conectados (ou a conectar) ao SSO & Cadastro Único.</p>
          <IntegrationDiagram />
          <div className="flex items-center justify-center gap-6 mt-4 text-[11px] text-[#69656c]">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#10b981]" /> Integrado</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#9ca3af]" /> Backlog</span>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#1a1a1a]">Detalhamento por Produto</h2>
            <span className="text-xs font-semibold text-[#3b82f6] bg-[#3b82f6]/8 px-3 py-1 rounded-full">Versão atual do SSO: v2</span>
          </div>
          <div className="space-y-3">
            {PRODUCTS.map(product => {
              const s = STATUS_CONFIG[product.status];
              return (
                <div key={product.name} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 sm:p-6 hover:shadow-lg hover:shadow-black/5 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f5f5f5] to-[#ebebeb] flex items-center justify-center border border-[rgba(26,26,26,0.04)] flex-shrink-0">
                        <span className="text-base font-bold text-[#49494d]">{product.name.charAt(0)}</span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[#1a1a1a]">{product.name}</h3>
                        <p className="text-xs text-[#69656c]">{product.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 sm:text-right">
                      <div className="hidden sm:block text-right">
                        <p className="text-xs text-[#49494d] font-medium">{product.area}</p>
                        <p className="text-[10px] text-[#69656c]">{product.team}</p>
                      </div>
                      {product.version && (
                        <span className="px-2 py-0.5 rounded-full bg-[#3b82f6]/8 text-[10px] font-bold text-[#3b82f6]">{product.version}</span>
                      )}
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${s.bg} ${s.text}`}>
                        {s.label}
                      </span>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-4 h-1.5 rounded-full bg-[rgba(26,26,26,0.04)] overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: s.barWidth, background: product.status === "backlog" ? "#e5e5e5" : product.status === "planned" ? "#d4d4d8" : product.status === "importing" ? "#f59e0b" : product.status === "integrating" ? "#3b82f6" : "#10b981" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
