import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Home, Network, Rocket, Code2, LayoutGrid, Users, HelpCircle,
  FileText, ClipboardCheck, Menu, X, ChevronRight, Search,
  ExternalLink, Sparkles, Target
} from "lucide-react";

const NAV = [
  { to: "/", icon: Home, label: "Visão Geral", badge: null },
  { to: "/architecture", icon: Network, label: "Arquitetura", badge: null },
  { to: "/getting-started", icon: Rocket, label: "Como Começar", badge: "novo" },
  { to: "/api", icon: Code2, label: "Guia de APIs", badge: null },
  { to: "/screens", icon: LayoutGrid, label: "Telas e UX", badge: null },
  { to: "/team", icon: Users, label: "Time e Contato", badge: null },
  { to: "/faq", icon: HelpCircle, label: "FAQ Técnico", badge: null },
  { to: "/changelog", icon: FileText, label: "Changelog", badge: null },
  { to: "/roadmap", icon: Target, label: "Roadmap", badge: "novo" },
  { to: "/action-plan", icon: ClipboardCheck, label: "Plano de Ação", badge: null },
];

export default function DocsLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const currentPage = NAV.find(n => n.to === location.pathname) || NAV[0];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-[280px] bg-slate-950/95 backdrop-blur-xl
        border-r border-white/[0.06] z-50 flex flex-col
        transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/[0.06]">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 overflow-hidden p-1">
              <img src="/icon.png" alt="Afya" className="w-full h-full object-contain brightness-0 invert" />
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight">
                AFYA <span className="text-blue-400">SSO</span>
              </span>
              <span className="block text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                Portal do Desenvolvedor
              </span>
            </div>
          </NavLink>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg glass glass-hover text-sm text-slate-400 transition-all"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Buscar na documentação...</span>
            <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono">⌘K</kbd>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto">
          <div className="mb-2 px-3">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
              Documentação
            </span>
          </div>
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium mb-0.5
                transition-all duration-200
                ${isActive
                  ? "bg-blue-500/10 text-blue-400 border-l-2 border-blue-400 -ml-[1px]"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
                }
              `}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.label}</span>
              {item.badge && (
                <span className="badge-new text-white ml-auto">{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-4 py-4 border-t border-white/[0.06] space-y-3">
          <NavLink
            to="/user"
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-blue-500/20 text-xs font-semibold text-blue-300 hover:text-blue-200 hover:border-blue-500/30 transition-all"
          >
            <Users className="w-3.5 h-3.5" />
            Ir para Visao Executiva
          </NavLink>
          <div className="glass rounded-xl p-3.5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">Sistemas Online</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              SSO v1.0.0 · BLH v1.0.0
            </p>
            <p className="text-[11px] text-slate-500">
              Ultima atualizacao: Mar 2026
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-14 flex items-center justify-between px-4 sm:px-6 border-b border-white/[0.06] bg-slate-950/80 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-400" />
            </button>

            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-slate-500">Docs</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-300 font-medium">{currentPage.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <NavLink
              to="/user"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-blue-300 glass glass-hover transition-all"
            >
              <Users className="w-3 h-3" />
              Visao Executiva
            </NavLink>
            <a
              href="https://identity-api.develop.afya.systems/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 glass glass-hover transition-all"
            >
              <ExternalLink className="w-3 h-3" />
              Swagger API
            </a>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">v1.0.0</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
