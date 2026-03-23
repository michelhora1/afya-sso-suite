import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authSSO } from "../lib/sso/auth";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    authSSO.logout();
  }, []);

  return (
    <section className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
            Sessão encerrada
          </span>
        </h2>
        <p className="text-gray-300 mb-6">
          Você saiu da sua conta com sucesso.
        </p>
        <button
          onClick={() => navigate("/login", { replace: true })}
          className="px-6 py-3 bg-gradient-to-b from-blue-600 to-blue-400 rounded-lg font-semibold"
        >
          Ir para Login
        </button>
      </div>
    </section>
  );
}
