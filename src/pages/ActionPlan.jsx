import { useState } from "react";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";

const PHASES = [
  {
    name: "Fase 1 — Coleta de Insumos",
    status: "done",
    tasks: [
      { task: "Clonar e analisar repositórios SSO + Cadastro Único", responsible: "Time Foundation", effort: "2d", status: "done", priority: "P0" },
      { task: "Auditar documentação parcial existente", responsible: "Guilherme", effort: "1d", status: "done", priority: "P0" },
      { task: "Exportar e organizar transcrições de reuniões (Read AI)", responsible: "Gestor", effort: "1d", status: "done", priority: "P0" },
      { task: "Exportar/organizar telas do Figma por fluxo", responsible: "Design", effort: "2d", status: "done", priority: "P1" },
      { task: "Revisar apresentação PowerPoint existente (Q1 2026)", responsible: "Gestor", effort: "0.5d", status: "done", priority: "P1" },
      { task: "Mapear ecossistema de produtos e status SSO de cada um", responsible: "Guilherme", effort: "1d", status: "done", priority: "P0" },
    ],
  },
  {
    name: "Fase 2 — Estruturação",
    status: "done",
    tasks: [
      { task: "Definir ferramenta do portal (React + Vite + Tailwind)", responsible: "Time Foundation", effort: "0.5d", status: "done", priority: "P0" },
      { task: "Criar estrutura de navegação (sitemap com 9 seções)", responsible: "Gestor", effort: "0.5d", status: "done", priority: "P0" },
      { task: "Montar templates de página com design system", responsible: "Frontend", effort: "2d", status: "done", priority: "P0" },
      { task: "Definir padrões de escrita (tom técnico e acessível)", responsible: "Gestor", effort: "0.5d", status: "done", priority: "P1" },
    ],
  },
  {
    name: "Fase 3 — Produção de Conteúdo",
    status: "current",
    tasks: [
      { task: "Escrever Home / Visão Geral com bento grid", responsible: "Gestor + IA", effort: "1d", status: "done", priority: "P0" },
      { task: "Criar diagramas de arquitetura (SVG interativos)", responsible: "Gestor + IA", effort: "2d", status: "done", priority: "P0" },
      { task: "Escrever Getting Started (passo a passo com código)", responsible: "Guilherme", effort: "2d", status: "done", priority: "P0" },
      { task: "Documentar APIs com exemplos request/response", responsible: "Guilherme + Michel", effort: "3d", status: "in_progress", priority: "P0" },
      { task: "Montar galeria de telas Figma", responsible: "Design + Frontend", effort: "2d", status: "pending", priority: "P1" },
      { task: "Escrever FAQ técnico (15+ perguntas)", responsible: "Gestor", effort: "1d", status: "done", priority: "P0" },
      { task: "Escrever Changelog com releases e roadmap", responsible: "Gestor", effort: "0.5d", status: "done", priority: "P1" },
      { task: "Documentar time e canais de suporte", responsible: "Gestor", effort: "0.5d", status: "done", priority: "P1" },
    ],
  },
  {
    name: "Fase 4 — Revisão e Lançamento",
    status: "pending",
    tasks: [
      { task: "Revisão técnica com time Foundation", responsible: "Pan + Guilherme", effort: "1d", status: "pending", priority: "P0" },
      { task: "Revisão com 2 times consumidores (beta readers)", responsible: "Gestor", effort: "2d", status: "pending", priority: "P0" },
      { task: "Ajustes finais baseados no feedback", responsible: "Frontend", effort: "2d", status: "pending", priority: "P0" },
      { task: "Deploy do portal na URL interna", responsible: "SRE (Ítalo)", effort: "0.5d", status: "pending", priority: "P0" },
      { task: "Comunicação de lançamento (Slack + email)", responsible: "Gestor + Cristina", effort: "0.5d", status: "pending", priority: "P1" },
    ],
  },
];

const STATUS_ICONS = {
  done: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
  in_progress: <Clock className="w-4 h-4 text-blue-400 animate-pulse" />,
  pending: <Circle className="w-4 h-4 text-slate-600" />,
};

const STATUS_TEXT = {
  done: { label: "Concluído", color: "text-emerald-400" },
  in_progress: { label: "Em andamento", color: "text-blue-400" },
  pending: { label: "Pendente", color: "text-slate-500" },
};

const PHASE_STATUS = {
  done: { bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400" },
  current: { bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400 animate-pulse" },
  pending: { bg: "bg-slate-500/10", text: "text-slate-400", dot: "bg-slate-500" },
};

const PRIORITY_STYLES = {
  P0: "bg-red-500/10 text-red-400",
  P1: "bg-amber-500/10 text-amber-400",
  P2: "bg-slate-500/10 text-slate-400",
};

const TOP_5 = [
  "Completar documentação de APIs com exemplos request/response para todos os endpoints",
  "Montar galeria de telas Figma organizada por fluxo (login, registro, account center)",
  "Agendar revisão técnica com Pan e Guilherme para validar conteúdo",
  "Selecionar 2 times consumidores para beta review (sugestão: WhiteBook e Afya One)",
  "Preparar deploy do portal em URL interna com SRE (Ítalo)",
];

export default function ActionPlan() {
  const totalTasks = PHASES.reduce((sum, p) => sum + p.tasks.length, 0);
  const doneTasks = PHASES.reduce((sum, p) => sum + p.tasks.filter(t => t.status === "done").length, 0);
  const progress = Math.round((doneTasks / totalTasks) * 100);

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Plano de Ação</h1>
        <p className="text-slate-400">Checklist executável para construir o portal de documentação.</p>
      </div>

      {/* Progress */}
      <div className="bento-card p-5 animate-slide-up-delayed">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-white">Progresso Geral</span>
          <span className="text-sm font-bold text-blue-400">{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
          <span>{doneTasks}/{totalTasks} tarefas concluídas</span>
          <span>•</span>
          <span>4 fases</span>
        </div>
      </div>

      {/* Top 5 */}
      <div className="bento-card p-5 relative overflow-hidden animate-slide-up-delayed">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
        <div className="relative">
          <h2 className="text-base font-bold text-white mb-3">🎯 Top 5 Ações Imediatas</h2>
          <div className="space-y-2">
            {TOP_5.map((action, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-[10px] font-bold text-blue-400 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-slate-300">{action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phases */}
      <div className="space-y-6 animate-slide-up-delayed-2">
        {PHASES.map(phase => {
          const ps = PHASE_STATUS[phase.status];
          const phaseDone = phase.tasks.filter(t => t.status === "done").length;
          return (
            <div key={phase.name} className="bento-card overflow-hidden">
              <div className="px-5 py-4 flex items-center justify-between border-b border-white/[0.04]">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${ps.dot}`} />
                  <h3 className="text-sm font-bold text-white">{phase.name}</h3>
                </div>
                <span className={`text-xs font-medium ${ps.text}`}>{phaseDone}/{phase.tasks.length}</span>
              </div>

              <div className="divide-y divide-white/[0.03]">
                {phase.tasks.map((task, j) => (
                  <div key={j} className="flex items-center gap-3 px-5 py-3 table-row">
                    <div className="flex-shrink-0">{STATUS_ICONS[task.status]}</div>
                    <span className={`text-sm flex-1 min-w-0 ${task.status === "done" ? "text-slate-500 line-through" : "text-slate-300"}`}>
                      {task.task}
                    </span>
                    <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
                      <span className="text-[10px] text-slate-500">{task.responsible}</span>
                      <span className="text-[10px] text-slate-600">{task.effort}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${PRIORITY_STYLES[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
