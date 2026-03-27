import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import DocsLayout from "./layouts/DocsLayout";
import UserLayout from "./layouts/UserLayout";
import PasswordGate from "./components/PasswordGate";

/* ── Dev Portal Pages ──────────────────────────────────────── */
const Home = lazy(() => import("./pages/Home"));
const Architecture = lazy(() => import("./pages/Architecture"));
const GettingStarted = lazy(() => import("./pages/GettingStarted"));
const ApiReference = lazy(() => import("./pages/ApiReference"));
const Screens = lazy(() => import("./pages/Screens"));
const Team = lazy(() => import("./pages/Team"));
const Faq = lazy(() => import("./pages/Faq"));
const Changelog = lazy(() => import("./pages/Changelog"));
const ActionPlan = lazy(() => import("./pages/ActionPlan"));
const Roadmap = lazy(() => import("./pages/Roadmap"));
const IntegrationGuide = lazy(() => import("./pages/IntegrationGuide"));

/* ── Executive / User-facing Pages ─────────────────────────── */
const UserHome = lazy(() => import("./pages/user/UserHome"));
const LoginJourney = lazy(() => import("./pages/user/LoginJourney"));
const CadastroUnico = lazy(() => import("./pages/user/CadastroUnico"));
const Ecosystem = lazy(() => import("./pages/user/Ecosystem"));
const UserArchitecture = lazy(() => import("./pages/user/UserArchitecture"));
const UserRoadmap = lazy(() => import("./pages/user/UserRoadmap"));
const UserTeam = lazy(() => import("./pages/user/UserTeam"));
const IntegrationModel = lazy(() => import("./pages/user/IntegrationModel"));

function DocsLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        <span className="text-sm text-slate-500">Carregando...</span>
      </div>
    </div>
  );
}

function UserLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-[#ce0058]/30 border-t-[#ce0058] rounded-full animate-spin" />
        <span className="text-sm text-[#69656c]">Carregando...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PasswordGate>
    <Routes>
      {/* ── Executive / User-facing site (light theme) ── */}
      <Route path="/user/*" element={
        <UserLayout>
          <Suspense fallback={<UserLoader />}>
            <Routes>
              <Route path="/" element={<UserHome />} />
              <Route path="/login-journey" element={<LoginJourney />} />
              <Route path="/cadastro-unico" element={<CadastroUnico />} />
              <Route path="/ecosystem" element={<Ecosystem />} />
              <Route path="/architecture" element={<UserArchitecture />} />
              <Route path="/roadmap" element={<UserRoadmap />} />
              <Route path="/integration-model" element={<IntegrationModel />} />
            </Routes>
          </Suspense>
        </UserLayout>
      } />

      {/* ── Dev Portal (dark theme) ── */}
      <Route path="/*" element={
        <DocsLayout>
          <Suspense fallback={<DocsLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/architecture" element={<Architecture />} />
              <Route path="/getting-started" element={<GettingStarted />} />
              <Route path="/api" element={<ApiReference />} />
              <Route path="/screens" element={<Screens />} />
              <Route path="/team" element={<Team />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/changelog" element={<Changelog />} />
              <Route path="/action-plan" element={<ActionPlan />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/integration-guide" element={<IntegrationGuide />} />
            </Routes>
          </Suspense>
        </DocsLayout>
      } />
    </Routes>
    </PasswordGate>
  );
}
