import { useNavigate } from "react-router-dom";
import { authSSO } from "../lib/sso/auth";

export default function SubHeader({ username, displayName, loginType }) {
  const navigate = useNavigate();

  function handleLogout() {
    authSSO.logout();
    navigate("/logout", { replace: true });
  }
  return (
    <div className="fixed top-14 sm:top-16 md:top-20 left-0 right-0 z-40 bg-white/5 backdrop-blur-sm border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-md bg-blue-500/20 border border-blue-400/20 text-sm">
              <span className="text-blue-200 font-semibold">Usuário</span>
              <span className="ml-2 text-white">{username}</span>
            </div>
            <div className="px-3 py-1 rounded-md bg-white/10 border border-white/20 text-sm">
              <span className="text-gray-200 font-semibold">Nome</span>
              <span className="ml-2 text-white">{displayName}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-md bg-cyan-500/20 border border-cyan-400/20 text-sm">
              <span className="text-cyan-200 font-semibold">Login tipo</span>
              <span className="ml-2 text-white">{loginType}</span>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-1 rounded-md bg-red-500/20 border border-red-400/30 text-sm hover:bg-red-500/30 transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
