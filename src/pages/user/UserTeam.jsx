import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const LEADERSHIP = [
  {
    name: "Cristina Beltrame",
    role: "Gerente Sênior",
    area: "Foundation",
    desc: "Liderança da área Foundation. Ponto focal para alinhamento estratégico, roadmap e priorização cross-team.",
    avatar: "CB",
    photo: "/Members/cristina.jpg",
  },
];

const MANAGERS = [
  {
    name: "Guilherme Garcia",
    role: "Gerente de SSO e Cadastro Único",
    area: "SSO & Cadastro Único",
    desc: "Responsável pela estratégia, roadmap e execução do SSO e Cadastro Único. Referência para decisões de arquitetura e integração.",
    avatar: "GG",
    photo: "/Members/WhatsApp Image 2026-02-23 at 10.25.46.jpeg",
  },
  {
    name: "Pedro Augusto",
    role: "Gerente de Produto Foundation",
    area: "Foundation",
    desc: "Gestão de produto de Foundation. Supervisão técnica geral do ecossistema e alinhamento com stakeholders.",
    avatar: "PA",
    photo: null,
  },
];

const ENGINEERS = [
  { name: "Athos Souza", role: "Desenvolvedor Sênior Fullstack", avatar: "AS", photo: null },
  { name: "Matheus Silva", role: "Desenvolvedor Sênior Backend", avatar: "MS", photo: "/Members/matheus.jpg" },
  { name: "Alesson Bezerra", role: "Desenvolvedor Sênior Backend", avatar: "AB", photo: "/Members/alesson.jpg" },
  { name: "José Stênio", role: "Desenvolvedor Sênior Frontend", avatar: "JS", photo: null },
  { name: "Michel Horas", role: "Desenvolvedor Sênior Frontend", avatar: "MH", photo: null },
];

const QA_TEAM = [
  { name: "Kauê Bariani", role: "QA Sênior", avatar: "KB", photo: "/Members/kaue.jpg" },
  { name: "Marcos Cruz", role: "QA Sênior", avatar: "MC", photo: "/Members/marcos.jpg" },
];

function Avatar({ person, size = "w-12 h-12", textSize = "text-sm", gradient = "from-[#ce0058] to-[#e84a87]" }) {
  if (person.photo) {
    return <img src={person.photo} alt={person.name} className={`${size} rounded-2xl object-cover border border-[rgba(26,26,26,0.08)] flex-shrink-0`} />;
  }
  return (
    <div className={`${size} rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center ${textSize} font-bold text-white flex-shrink-0`}>
      {person.avatar}
    </div>
  );
}

export default function UserTeam() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#ce0058]/3 via-white to-[#ce0058]/2" />
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16 sm:py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight mb-4">
              <span className="text-[#1a1a1a]">Nosso</span>{" "}
              <span className="text-[#ce0058]">Time</span>
            </h1>
            <p className="text-lg text-[#49494d] leading-relaxed max-w-xl">
              Conheça as pessoas por trás do SSO & Cadastro Único da Afya.
            </p>
          </div>
        </div>
      </section>

      {/* Liderança */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12">
        <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">Liderança</h2>

        {/* Director */}
        {LEADERSHIP.map(person => (
          <div key={person.name} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 mb-4 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
            <div className="flex items-center gap-5">
              <Avatar person={person} size="w-16 h-16" textSize="text-lg" gradient="from-[#ce0058] to-[#e84a87]" />
              <div>
                <h3 className="text-lg font-bold text-[#1a1a1a]">{person.name}</h3>
                <p className="text-sm font-semibold text-[#ce0058]">{person.role} — {person.area}</p>
                <p className="text-sm text-[#69656c] mt-1">{person.desc}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Managers */}
        <div className="grid sm:grid-cols-2 gap-4">
          {MANAGERS.map(person => (
            <div key={person.name} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
              <div className="flex items-start gap-4">
                <Avatar person={person} size="w-13 h-13" gradient="from-[#8b5cf6] to-[#a78bfa]" />
                <div>
                  <h3 className="text-base font-bold text-[#1a1a1a]">{person.name}</h3>
                  <p className="text-xs font-semibold text-[#8b5cf6]">{person.role}</p>
                  <p className="text-xs text-[#69656c] mt-1 leading-relaxed">{person.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engenharia */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12">
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">Engenharia</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENGINEERS.map(person => (
              <div key={person.name} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Avatar person={person} size="w-11 h-11" textSize="text-xs" gradient="from-[#3b82f6] to-[#60a5fa]" />
                  <div>
                    <h3 className="text-sm font-bold text-[#1a1a1a]">{person.name}</h3>
                    <p className="text-xs text-[#3b82f6] font-medium">{person.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QA */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12">
        <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">Qualidade</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {QA_TEAM.map(person => (
            <div key={person.name} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
              <div className="flex items-center gap-3">
                <Avatar person={person} size="w-11 h-11" textSize="text-xs" gradient="from-[#10b981] to-[#34d399]" />
                <div>
                  <h3 className="text-sm font-bold text-[#1a1a1a]">{person.name}</h3>
                  <p className="text-xs text-[#10b981] font-medium">{person.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-3">Precisa falar com o time?</h2>
            <p className="text-[#49494d] mb-6">
              Para integrações, fale com Guilherme Garcia ou Pedro Augusto.
              Para estratégia e roadmap, fale com Cristina Beltrame.
            </p>
            <NavLink
              to="/team"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ce0058] text-white text-sm font-bold shadow-lg shadow-[#ce0058]/20 hover:shadow-[#ce0058]/30 hover:scale-[1.02] transition-all"
            >
              Ver detalhes no Portal Técnico
              <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
