import { useEffect, useState } from "react";
import { ECOSISTEMA } from "../data/ecossistema";

export default function Dashboard() {
  const [role, setRole] = useState("profissional");

  useEffect(() => {
    const r = localStorage.getItem("afya-role");
    if (r) setRole(r);
  }, []);

  const filtered = ECOSISTEMA.filter((c) => c.roleTargets.includes(role));

  return (
    <section id="dashboard" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Seu Painel
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Personalizado pelo AFYA SSO
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto">
            Acesse rapidamente suas soluções do ecossistema Afya com identidade única AFYA ID.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 mb-8">
          <button
            onClick={() => {
              setRole("profissional");
              localStorage.setItem("afya-role", "profissional");
            }}
            className={`px-4 py-2 rounded-lg border ${role === "profissional" ? "bg-blue-500/30 border-blue-400/30" : "bg-white/5 border-white/10"}`}
          >
            Profissional de saúde
          </button>
          <button
            onClick={() => {
              setRole("aluno");
              localStorage.setItem("afya-role", "aluno");
            }}
            className={`px-4 py-2 rounded-lg border ${role === "aluno" ? "bg-blue-500/30 border-blue-400/30" : "bg-white/5 border-white/10"}`}
          >
            Aluno
          </button>
          <button
            onClick={() => {
              setRole("gestor");
              localStorage.setItem("afya-role", "gestor");
            }}
            className={`px-4 py-2 rounded-lg border ${role === "gestor" ? "bg-blue-500/30 border-blue-400/30" : "bg-white/5 border-white/10"}`}
          >
            Gestor
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6">
          {filtered.map((c) => (
            <div
              key={c.name}
              className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-slate-700 rounded-xl sm:rounded-2xl p-6 sm:p-8 transition-all duration-300 overflow-visible group flex flex-col h-full"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                  <img src={c.logo} alt={`${c.name} logo`} className="w-8 h-8 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold">{c.name}</h3>
                  <p className="text-xs sm:text-sm text-blue-300">Parte do ecossistema Afya</p>
                </div>
              </div>

              <p className="text-gray-300 text-sm sm:text-base mb-4">{c.description}</p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {c.actions.map((a) => (
                  <a
                    key={a.label}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm"
                  >
                    {a.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

