import { Crown, Code2, TestTube } from "lucide-react";

/* ── Liderança ─────────────────────────────────────────────── */
const LEADERSHIP = [
  {
    name: "Cristina Beltrame",
    role: "Gerente Senior",
    area: "Foundation",
    desc: "Lideranca da area Foundation. Ponto focal para alinhamento estrategico, roadmap e priorizacao cross-team.",
    avatar: "CB",
    photo: "/Members/cristina.jpg",
    tier: "director",
  },
];

const MANAGERS = [
  {
    name: "Guilherme Garcia",
    role: "Gerente de SSO e Cadastro Unico",
    area: "SSO & Cadastro Unico",
    desc: "Responsavel pela estrategia, roadmap e execucao do SSO e Cadastro Unico. Referencia para decisoes de arquitetura e integracao.",
    avatar: "GG",
    photo: "/Members/WhatsApp Image 2026-02-23 at 10.25.46.jpeg",
  },
  {
    name: "Pedro Augusto",
    role: "Gerente de Produto Foundation",
    area: "Foundation",
    desc: "Gestao de produto de Foundation. Supervisao tecnica geral do ecossistema e alinhamento com stakeholders.",
    avatar: "PA",
    photo: "/Members/Pedro.png",
  },
];

/* ── Engenharia ────────────────────────────────────────────── */
const ENGINEERS = [
  {
    name: "Athos Souza",
    role: "Desenvolvedor Senior Fullstack",
    area: "Engenharia",
    desc: "Desenvolvimento fullstack de funcionalidades SSO e Cadastro Unico.",
    avatar: "AS",
    photo: "/Members/athos.jpg",
  },
  {
    name: "Matheus Silva",
    role: "Desenvolvedor Senior Backend",
    area: "Engenharia",
    desc: "Desenvolvimento backend, APIs e integracao de servicos.",
    avatar: "MS",
    photo: "/Members/matheus.jpg",
  },
  {
    name: "Alesson Bezerra",
    role: "Desenvolvedor Senior Backend",
    area: "Engenharia",
    desc: "Desenvolvimento backend, APIs e integracao de servicos.",
    avatar: "AB",
    photo: "/Members/alesson.jpg",
  },
  {
    name: "Jose Stenio",
    role: "Desenvolvedor Senior Frontend",
    area: "Engenharia",
    desc: "Desenvolvimento frontend, interfaces de usuario e widget embarcavel.",
    avatar: "JS",
    photo: "/Members/jose.png",
  },
  {
    name: "Michel Horas",
    role: "Desenvolvedor Senior Frontend",
    area: "Engenharia",
    desc: "Desenvolvimento frontend e manutencao do BLH.",
    avatar: "MH",
    photo: "/Members/Michel.png",
  },
];

/* ── QA ────────────────────────────────────────────────────── */
const QA_TEAM = [
  {
    name: "Kaue Bariani",
    role: "QA Senior",
    area: "Qualidade",
    desc: "Testes automatizados, QA e garantia de qualidade do ecossistema SSO.",
    avatar: "KB",
    photo: "/Members/kaue.jpg",
  },
  {
    name: "Marcos Cruz",
    role: "QA Senior",
    area: "Qualidade",
    desc: "Testes automatizados, QA e garantia de qualidade do ecossistema SSO.",
    avatar: "MC",
    photo: "/Members/marcos.jpg",
  },
];

const AREAS = [
  { name: "Novas Integracoes", contact: "Guilherme Garcia / Pedro Augusto", how: "Agendar reuniao de kickoff para alinhamento de requisitos" },
  { name: "Bugs & Incidentes", contact: "Canal #sso-suporte", how: "Abrir issue no repositorio com reproducao do problema" },
  { name: "Infra & Deploy", contact: "Canal SRE", how: "Solicitacao via canal SRE ou ticket formal" },
  { name: "Estrategia & Roadmap", contact: "Cristina Beltrame", how: "Agendar reuniao ou levar a reuniao mensal de Foundation" },
];

export default function Team() {
  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Time e Contato</h1>
        <p className="text-slate-400">Conheça o time Foundation e saiba como obter suporte.</p>
      </div>

      {/* Leadership */}
      <section className="animate-slide-up-delayed">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Crown className="w-4 h-4 text-amber-400" />
          Lideranca
        </h2>

        {/* Director */}
        {LEADERSHIP.map(person => (
          <div key={person.name} className="bento-card p-5 mb-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent" />
            <div className="relative flex items-center gap-4">
              {person.photo ? (
                <img src={person.photo} alt={person.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500/20" />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-400 flex items-center justify-center text-base font-bold text-white flex-shrink-0 border-2 border-amber-500/20">
                  {person.avatar}
                </div>
              )}
              <div>
                <h3 className="text-base font-semibold text-white">{person.name}</h3>
                <p className="text-xs text-amber-400 font-semibold">{person.role} — {person.area}</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{person.desc}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Managers side by side */}
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {MANAGERS.map(person => (
            <div key={person.name} className="bento-card p-4 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/3 to-transparent" />
              <div className="relative flex items-start gap-3">
                {person.photo ? (
                  <img src={person.photo} alt={person.name} className="w-12 h-12 rounded-xl object-cover border border-purple-500/20 flex-shrink-0" />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center text-sm font-bold text-white flex-shrink-0 border border-purple-500/20">
                    {person.avatar}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">{person.name}</h3>
                  <p className="text-xs text-purple-400 font-medium">{person.role}</p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{person.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering */}
      <section>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Code2 className="w-4 h-4 text-blue-400" />
          Engenharia
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ENGINEERS.map(person => (
            <div key={person.name} className="bento-card p-4 group">
              <div className="flex items-start gap-3">
                {person.photo ? (
                  <img src={person.photo} alt={person.name} className="w-10 h-10 rounded-xl object-cover border border-white/10 flex-shrink-0" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {person.avatar}
                  </div>
                )}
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

      {/* QA */}
      <section>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <TestTube className="w-4 h-4 text-emerald-400" />
          Qualidade
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {QA_TEAM.map(person => (
            <div key={person.name} className="bento-card p-4 group">
              <div className="flex items-start gap-3">
                {person.photo ? (
                  <img src={person.photo} alt={person.name} className="w-10 h-10 rounded-xl object-cover border border-white/10 flex-shrink-0" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {person.avatar}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">{person.name}</h3>
                  <p className="text-xs text-emerald-400 font-medium">{person.role}</p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{person.desc}</p>
                </div>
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
