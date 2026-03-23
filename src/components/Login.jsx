import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authSSO } from "../lib/sso/auth";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("profissional");
  const [error, setError] = useState("");

  function handleLocalLogin(e) {
    e.preventDefault();
    if (username === "afya123" && password === "afya123") {
      authSSO.login({
        username,
        role,
        displayName: "Seu Nome aqui",
        loginType: "Acesso Local",
      });
      setError("");
      navigate("/dashboard", { replace: true });
    } else {
      setError("Credenciais inválidas");
    }
  }

  return (
    <section id="login" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Entrar
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AFYA ID ou Login Local
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4">Login Local</h3>
            <form onSubmit={handleLocalLogin} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Usuário</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="afya123"
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Senha</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="afya123"
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Papel</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white"
                >
                  <option value="profissional">Profissional de saúde</option>
                  <option value="aluno">Aluno</option>
                  <option value="gestor">Gestor</option>
                </select>
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button className="w-full py-2.5 bg-gradient-to-b from-blue-600 to-blue-400 rounded-lg font-semibold">Entrar</button>
            </form>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4">Entrar com AFYA ID</h3>
            <p className="text-gray-300 text-sm mb-4">Redireciona para o provedor AFYA ID para autenticação SSO.</p>
            <a
              href="http://localhost:3001/"
              className="w-full inline-block text-center py-2.5 bg-white/10 border border-white/20 hover:bg-white/15 rounded-lg font-semibold"
            >
              Entrar com AFYA ID
            </a>
            <p className="text-gray-400 text-xs mt-3">Posteriormente, enviaremos appID e appTenant neste fluxo.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
