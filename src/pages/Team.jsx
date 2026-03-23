import { Mail, MessageSquare, Calendar, ExternalLink } from "lucide-react";

const TEAM = [
  { name: "Cristina", role: "Head of Foundation", area: "Liderança", desc: "Líder da área Foundation. Ponto focal para alinhamento estratégico e roadmap.", avatar: "C" },
  { name: "Guilherme", role: "Tech Lead SSO", area: "Engenharia", desc: "Líder técnico da implementação SSO. Referência para decisões de arquitetura e integração.", avatar: "G" },
  { name: "Pan (Pedro)", role: "Tech Lead Foundation", area: "Engenharia", desc: "Líder técnico de Foundation. Supervisão técnica geral do ecossistema.", avatar: "P" },
  { name: "Michel", role: "SSO Developer", area: "Engenharia", desc: "Desenvolvimento de funcionalidades SSO e manutenção do BLH.", avatar: "M" },
  { name: "Gabriel", role: "SSO Developer", area: "Engenharia", desc: "Desenvolvimento frontend e backend. Alto comprometimento com a plataforma.", avatar: "Ga" },
  { name: "Ítalo", role: "SRE Lead", area: "Infraestrutura", desc: "Liderança de SRE. Responsável por disponibilidade, monitoramento e infraestrutura.", avatar: "I" },
  { name: "Diogo", role: "Arquiteto", area: "Engenharia", desc: "Arquitetura e engenharia de soluções técnicas do SSO.", avatar: "D" },
];

const CHANNELS = [
  {
    icon: MessageSquare,
    name: "Slack #sso-suporte",
    desc: "Canal principal para dúvidas técnicas de integração",
    type: "Suporte técnico",
    color: "blue",
  },
  {
    icon: MessageSquare,
    name: "Slack #sso-status",
    desc: "Notificações de incidentes e manutenções programadas",
    type: "Status & Incidentes",
    color: "amber",
  },
  {
    icon: Mail,
    name: "foundation@afya.com.br",
    desc: "Email para solicitações formais e novas integrações",
    type: "Solicitações",
    color: "purple",
  },
  {
    icon: Calendar,
    name: "Office Hours",
    desc: "Sessão semanal aberta para dúvidas de integração (quartas 14h)",
    type: "Reuniões",
    color: "emerald",
  },
];

const AREAS = [
  { name: "Novas Integrações", contact: "Guilherme / Pan", how: "Agendar reunião de kickoff para alinhamento de requisitos" },
  { name: "Bugs & Incidentes", contact: "Canal #sso-suporte", how: "Abrir issue no repositório com reprodução do problema" },
  { name: "Mudanças de Schema", contact: "Guilherme", how: "Ticket descrevendo campo, justificativa e obrigatoriedade" },
  { name: "Infra & Deploy", contact: "Ítalo / Max", how: "Solicitação via canal SRE ou ticket formal" },
  { name: "Design System", contact: "Wallace / Daniel", how: "Revisão de componentes no monorepo do design system" },
  { name: "Estratégia & Roadmap", contact: "Cristina", how: "Agendar reunião ou levar à reunião mensal de Foundation" },
];

export default function Team() {
  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Time e Contato</h1>
        <p className="text-slate-400">Conheça o time Foundation e saiba como obter suporte.</p>
      </div>

      {/* Team Grid */}
      <section className="animate-slide-up-delayed">
        <h2 className="text-lg font-bold text-white mb-4">Time Foundation</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TEAM.map(person => (
            <div key={person.name} className="bento-card p-4 group">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                  {person.avatar}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">{person.name}</h3>
                  <p className="text-xs text-blue-400 font-medium">{person.role}</p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{person.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Channels */}
      <section className="animate-slide-up-delayed-2">
        <h2 className="text-lg font-bold text-white mb-4">Canais de Suporte</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {CHANNELS.map(ch => (
            <div key={ch.name} className="bento-card p-4 flex items-start gap-3 group">
              <div className={`p-2 rounded-lg bg-${ch.color}-500/10 flex-shrink-0`}>
                <ch.icon className={`w-4 h-4 text-${ch.color}-400`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-white">{ch.name}</h3>
                  <span className={`text-[10px] font-medium text-${ch.color}-400 bg-${ch.color}-500/10 px-1.5 py-0.5 rounded`}>{ch.type}</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{ch.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to request */}
      <section>
        <h2 className="text-lg font-bold text-white mb-4">Como Solicitar</h2>
        <div className="bento-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500">Assunto</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500">Contato</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500">Como proceder</th>
                </tr>
              </thead>
              <tbody>
                {AREAS.map(area => (
                  <tr key={area.name} className="border-b border-white/[0.03] table-row">
                    <td className="py-2.5 px-4 text-xs font-medium text-slate-200">{area.name}</td>
                    <td className="py-2.5 px-4 text-xs text-blue-400">{area.contact}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-400">{area.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
