import { ExternalLink, Monitor, Smartphone, Tablet } from "lucide-react";

const FLOWS = [
  {
    name: "Login / Sign-In",
    screens: [
      { title: "Tela de Login", desc: "Input de email/CPF + senha com branding do produto", status: "implemented" },
      { title: "Login Passwordless", desc: "Fluxo sem senha via OTP (email/SMS/ligação)", status: "implemented" },
      { title: "Seleção de Perfil", desc: "Multi-account: selecionar perfil quando há múltiplas contas", status: "implemented" },
      { title: "Verificação OTP", desc: "Input de código de verificação com countdown", status: "implemented" },
    ],
  },
  {
    name: "Registro / Sign-Up",
    screens: [
      { title: "Dados Pessoais", desc: "Nome completo, CPF, data de nascimento, nacionalidade", status: "implemented" },
      { title: "Dados Profissionais", desc: "CRM, especialidade, UF de registro", status: "implemented" },
      { title: "Educação", desc: "Instituição, ano de graduação, formação", status: "implemented" },
      { title: "Endereço", desc: "CEP com auto-complete, cidade, estado, bairro", status: "implemented" },
      { title: "Informações Adicionais", desc: "Redes sociais, campos extras configuráveis", status: "implemented" },
      { title: "Verificação de Canal", desc: "Escolha entre email, SMS ou ligação para OTP", status: "implemented" },
      { title: "Criação de Senha", desc: "Nova senha com indicador de força", status: "implemented" },
    ],
  },
  {
    name: "Recuperação de Senha",
    screens: [
      { title: "Seleção de Canal", desc: "Escolher método de recebimento do código", status: "implemented" },
      { title: "Código de Verificação", desc: "Input do código recebido", status: "implemented" },
      { title: "Nova Senha", desc: "Definir nova senha após validação", status: "implemented" },
    ],
  },
  {
    name: "Account Center",
    screens: [
      { title: "Perfil", desc: "Dados pessoais, avatar, informações editáveis", status: "planned" },
      { title: "Segurança", desc: "Alterar senha, MFA, dispositivos conectados", status: "planned" },
      { title: "Emails & Telefones", desc: "Gerenciar emails e telefones verificados", status: "planned" },
      { title: "Sessões Ativas", desc: "Listar e revogar sessões em outros dispositivos", status: "planned" },
    ],
  },
  {
    name: "Console Admin (Nexus)",
    screens: [
      { title: "Dashboard", desc: "KPIs: total de usuários, apps, eventos de auditoria, falhas", status: "implemented" },
      { title: "Gestão de Aplicações", desc: "CRUD de apps OAuth (SPA, Native, M2M, SAML)", status: "implemented" },
      { title: "Gestão de Usuários", desc: "Busca, criação, perfil detalhado, alteração de senha", status: "implemented" },
      { title: "Organizações", desc: "Hierarquia, templates, roles, membros", status: "implemented" },
      { title: "Audit Logs", desc: "Busca e filtragem de eventos com detalhamento", status: "implemented" },
      { title: "Configuração de Branding", desc: "Cores, logo, CSS customizado por aplicação", status: "implemented" },
    ],
  },
  {
    name: "Widget SSO",
    screens: [
      { title: "Widget Embarcado", desc: "iframe de autenticação com branding do produto", status: "implemented" },
      { title: "Callback", desc: "Tela de callback com troca de tokens", status: "implemented" },
    ],
  },
];

const STATUS_MAP = {
  implemented: { label: "Implementado", bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400" },
  in_design: { label: "Em design", bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400" },
  planned: { label: "Planejado", bg: "bg-slate-500/10", text: "text-slate-400", dot: "bg-slate-500" },
};

export default function Screens() {
  const totalScreens = FLOWS.reduce((sum, f) => sum + f.screens.length, 0);

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Telas e UX</h1>
        <p className="text-slate-400">
          {totalScreens} telas mapeadas em {FLOWS.length} fluxos. Galeria organizada por jornada do usuário.
        </p>
      </div>

      {/* Notice */}
      <div className="bento-card p-4 flex items-start gap-3 animate-slide-up-delayed">
        <div className="p-2 rounded-lg bg-blue-500/10 flex-shrink-0">
          <Monitor className="w-4 h-4 text-blue-400" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white mb-1">Figma Design System</h3>
          <p className="text-xs text-slate-400">
            As telas originais estão no Figma da Afya. Esta galeria documenta os fluxos e screenshots disponíveis.
            Para acesso ao Figma, solicite ao time de Design (Wallace / Daniel).
          </p>
        </div>
      </div>

      {/* Responsive Support */}
      <div className="grid grid-cols-3 gap-3 animate-slide-up-delayed">
        {[
          { icon: Monitor, label: "Desktop", desc: "Layout completo com sidebar", status: "Suportado" },
          { icon: Tablet, label: "Tablet", desc: "Layout adaptado responsivo", status: "Suportado" },
          { icon: Smartphone, label: "Mobile", desc: "Layout otimizado + WebView", status: "Suportado" },
        ].map(device => (
          <div key={device.label} className="bento-card p-4 text-center">
            <device.icon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <h4 className="text-xs font-semibold text-white">{device.label}</h4>
            <p className="text-[10px] text-slate-500 mt-0.5">{device.desc}</p>
            <span className="text-[10px] text-emerald-400 font-medium">{device.status}</span>
          </div>
        ))}
      </div>

      {/* Flows */}
      <div className="space-y-6 animate-slide-up-delayed-2">
        {FLOWS.map(flow => (
          <div key={flow.name}>
            <h2 className="text-lg font-bold text-white mb-3">{flow.name}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {flow.screens.map(screen => {
                const status = STATUS_MAP[screen.status];
                return (
                  <div key={screen.title} className="bento-card overflow-hidden group">
                    {/* Placeholder thumbnail */}
                    <div className="h-32 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-b border-white/[0.04] flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 to-cyan-500/3 group-hover:from-blue-500/8 group-hover:to-cyan-500/8 transition-colors" />
                      <div className="text-center relative">
                        <Monitor className="w-8 h-8 text-slate-700 mx-auto mb-1.5" />
                        <span className="text-[10px] text-slate-600">Preview em breve</span>
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm font-semibold text-slate-200">{screen.title}</h3>
                        <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded ${status.bg}`}>
                          <div className={`w-1 h-1 rounded-full ${status.dot}`} />
                          <span className={`text-[9px] font-medium ${status.text}`}>{status.label}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">{screen.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
