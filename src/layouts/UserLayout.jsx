import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { to: "/user", label: "Visão Geral", end: true },
  { to: "/user/login-journey", label: "Jornada de Login" },
  { to: "/user/cadastro-unico", label: "Cadastro Único" },
  { to: "/user/ecosystem", label: "Ecossistema" },
  { to: "/user/architecture", label: "Arquitetura" },
];

export default function UserLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-['Nunito',sans-serif] antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[rgba(26,26,26,0.06)]">
        <div className="max-w-[1440px] mx-auto flex items-center px-6 sm:px-12 lg:px-24 h-16">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-[rgba(26,26,26,0.04)] transition-colors"
            >
              <Menu className="w-5 h-5 text-[#1a1a1a]" />
            </button>
            <NavLink to="/user" className="flex items-center gap-2">
              <svg width="60" height="22" viewBox="0 0 60 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="19" fontFamily="Georgia, serif" fontWeight="400" fontStyle="italic" fontSize="24" fill="#ce0058">Afya</text>
              </svg>
              <div className="hidden sm:flex items-center gap-1.5 ml-2 pl-3 border-l border-[rgba(26,26,26,0.12)]">
                <span className="text-[11px] font-bold text-[#49494d] tracking-wider uppercase">SSO & Cadastro Único</span>
              </div>
            </NavLink>
          </div>

          {/* Center: Navigation (desktop) */}
          <nav className="hidden lg:flex items-center gap-1 mx-auto">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `
                  px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200
                  ${isActive
                    ? "bg-[#ce0058]/8 text-[#ce0058]"
                    : "text-[#69656c] hover:text-[#1a1a1a] hover:bg-[rgba(26,26,26,0.03)]"
                  }
                `}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Dev Portal link */}
          <div className="flex items-center gap-3 flex-shrink-0 ml-auto lg:ml-0">
            <NavLink
              to="/"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-bold text-[#69656c] hover:text-[#ce0058] border border-[rgba(26,26,26,0.1)] hover:border-[#ce0058]/30 transition-all"
            >
              Portal Dev
              <ArrowRight className="w-3 h-3" />
            </NavLink>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMenuOpen(false)} />
          <nav className="fixed top-0 left-0 w-80 h-full bg-white z-50 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 h-16 border-b border-[rgba(26,26,26,0.06)]">
              <span className="text-sm font-bold text-[#ce0058]">Menu</span>
              <button onClick={() => setMenuOpen(false)} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5 text-[#49494d]" />
              </button>
            </div>
            <div className="p-4 flex-1">
              {NAV_LINKS.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3 py-3 px-4 rounded-2xl text-sm font-semibold mb-1 transition-colors
                    ${isActive ? "bg-[#ce0058]/5 text-[#ce0058]" : "text-[#49494d] hover:bg-gray-50"}
                  `}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="p-4 border-t border-[rgba(26,26,26,0.06)]">
              <NavLink to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold text-[#69656c] hover:bg-gray-50">
                Portal Desenvolvedor <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>
          </nav>
        </>
      )}

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-[rgba(26,26,26,0.06)] mt-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="40" height="16" viewBox="0 0 40 16" fill="none"><text x="0" y="14" fontFamily="Georgia,serif" fontStyle="italic" fontSize="18" fill="#ce0058">Afya</text></svg>
            <span className="text-[11px] text-[#69656c]">© 2026 Afya Educacional. Todos os direitos reservados.</span>
          </div>
          <div className="text-[10px] text-[#69656c]/60">
            Afya Participações S.A — CNPJ: 23.399.329/0001-72 · Documento interno e confidencial
          </div>
        </div>
      </footer>
    </div>
  );
}
