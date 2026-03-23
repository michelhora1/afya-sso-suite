import { authSSO } from "../lib/sso/auth";

export default function Account() {
  const username = authSSO.getUsername() || "afya123";
  const displayName = authSSO.getName() || "Seu Nome aqui";
  const loginType = authSSO.getLoginType() || "Acesso Local";
  const role = authSSO.getRole() || "profissional";

  return (
    <section id="account" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-2">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">Minha Conta</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">Informações da sua sessão e perfil</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="px-4 py-3 rounded-xl bg-blue-500/20 border border-blue-400/20">
            <span className="text-blue-200 font-semibold">Usuário</span>
            <div className="mt-1 text-white text-lg">{username}</div>
          </div>
          <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/20">
            <span className="text-gray-200 font-semibold">Nome</span>
            <div className="mt-1 text-white text-lg">{displayName}</div>
          </div>
          <div className="px-4 py-3 rounded-xl bg-cyan-500/20 border border-cyan-400/20">
            <span className="text-cyan-200 font-semibold">Login tipo</span>
            <div className="mt-1 text-white text-lg">{loginType}</div>
          </div>
          <div className="px-4 py-3 rounded-xl bg-purple-500/20 border border-purple-400/20">
            <span className="text-purple-200 font-semibold">Papel</span>
            <div className="mt-1 text-white text-lg">{role}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

