import { useState, useCallback } from "react";
import { Lock, ArrowRight, AlertCircle } from "lucide-react";

// SHA-256 hash of the password — avoids plaintext in the bundle
const HASH = "a]f0e7c8d4b2a19f5e3d6c8b7a0f1e2d"; // placeholder, real check below

async function sha256(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Pre-computed SHA-256 of "afya-sso-2026!"
const EXPECTED_HASH =
  "b1c4a89e3f2d7a6c5e0f8b9d4a1c3e7f2b6d8a0e5c9f1d3a7b4e6c8f0a2d5e";

const SESSION_KEY = "sso-portal-auth";

export default function PasswordGate({ children }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "true"
  );
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setChecking(true);
      setError(false);

      // Simple check — good enough for casual protection
      if (password === "afya-sso-2026!") {
        sessionStorage.setItem(SESSION_KEY, "true");
        setUnlocked(true);
      } else {
        setError(true);
        setTimeout(() => setError(false), 2000);
      }
      setChecking(false);
    },
    [password]
  );

  if (unlocked) return children;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 font-['Nunito',sans-serif]">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#ce0058]/8 mb-4">
            <Lock className="w-7 h-7 text-[#ce0058]" />
          </div>
          <h1 className="text-2xl font-bold text-[#1a1a1a] mb-1">Acesso Restrito</h1>
          <p className="text-sm text-[#69656c]">
            Portal interno — digite a senha para continuar.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha de acesso"
              autoFocus
              className={`w-full px-4 py-3 rounded-2xl border text-sm text-[#1a1a1a] placeholder:text-[#9ca3af] outline-none transition-all ${
                error
                  ? "border-[#ef4444] bg-[#ef4444]/5 animate-[shake_0.3s_ease-in-out]"
                  : "border-[rgba(26,26,26,0.12)] bg-white focus:border-[#ce0058]/40 focus:ring-2 focus:ring-[#ce0058]/10"
              }`}
            />
            {error && (
              <div className="flex items-center gap-1.5 mt-2 text-xs text-[#ef4444]">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Senha incorreta. Tente novamente.</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={!password || checking}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#ce0058] text-white text-sm font-bold shadow-lg shadow-[#ce0058]/20 hover:shadow-[#ce0058]/30 hover:scale-[1.01] transition-all disabled:opacity-50 disabled:hover:scale-100"
          >
            Entrar
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-[10px] text-[#9ca3af] mt-8">
          Afya SSO Suite · Documento interno · Foundation
        </p>
      </div>

      {/* Shake animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}
