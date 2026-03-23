import { getEcosistema } from "../data/ecossistema";

export default function Ecosistema() {
  const companies = getEcosistema();

  return (
    <section id="ecosistema" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Ecossistema Afya
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Identidade Unificada com AFYA SSO
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto">
            Todas as empresas abaixo fazem parte do ecossistema Afya. Com AFYA ID e AFYA SSO, você tem um único acesso para experiências contínuas, seguras e governadas em todo o grupo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6">
          {companies.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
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
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <p className="text-gray-200 text-sm sm:text-base">
                  <span className="font-semibold text-blue-300">Como AFYA SSO/AFYA ID ajuda: </span>
                  AFYA SSO/AFYA ID oferece login único, MFA e governança para acesso ao {c.name} e demais soluções do ecossistema.
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
