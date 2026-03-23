import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

const FAQ_DATA = [
  {
    category: "Integração",
    items: [
      {
        q: "Como integrar o SSO no meu produto?",
        a: "Registre sua aplicação no console admin (Nexus) para obter client_id e redirect_uri. Implemente o Authorization Code Flow com PKCE seguindo o guia 'Como Começar'. Para integração mais rápida, considere usar o Widget embarcável via iframe."
      },
      {
        q: "Qual a diferença entre SSO e Cadastro Único?",
        a: "O SSO é o sistema de autenticação (login/logout/tokens), enquanto o Cadastro Único é a base unificada de identidade de usuários. O SSO autentica; o Cadastro Único resolve 'quem é este usuário' agregando emails, CPFs e dados de múltiplos produtos em um único Afya ID."
      },
      {
        q: "A integração é self-service?",
        a: "Não. Cada produto requer configuração específica: branding, campos de registro, redirect URIs e experiência de login. Entre em contato com o time Foundation para alinhar os requisitos antes de iniciar a integração técnica."
      },
      {
        q: "Posso usar o Widget SSO em vez de construir minha própria tela de login?",
        a: "Sim! O Widget é a forma recomendada de integração. Ele é um iframe embarcável com branding customizável que usa postMessage para comunicação segura. Veja a documentação do Widget Demo para exemplos de implementação."
      },
      {
        q: "Como integrar SSO em um app mobile (React Native)?",
        a: "Para apps React Native, a abordagem recomendada é usar WebView em vez da API completa. Carregue a tela de login SSO em uma WebView dedicada e capture o callback com os tokens via deep linking ou URL scheme."
      },
    ],
  },
  {
    category: "Dados",
    items: [
      {
        q: "Que dados estão disponíveis no Cadastro Único?",
        a: "Perfil completo (nome, foto, nascimento, gênero), emails verificados, telefones, documentos brasileiros (CPF, CRM, RG, INSS/PIS), endereços, formação acadêmica e profissional, registros profissionais, redes sociais e contexto de trabalho."
      },
      {
        q: "Como solicitar novos campos ou entidades?",
        a: "Abra um ticket com o time Foundation descrevendo o campo necessário, justificativa de negócio e se é obrigatório ou opcional. O time avalia impacto no schema, APIs e formulários dinâmicos de registro."
      },
      {
        q: "Como funciona a resolução de identidade (Afya ID)?",
        a: "O sistema usa cascata de matching: CPF (match perfeito) → Email+CPF → dados complementares (telefone, nome, nascimento). Quando há incerteza, o usuário confirma sua identidade. Registros são agregados, não duplicados — um Afya ID pode ter múltiplos emails e CPFs vinculados."
      },
    ],
  },
  {
    category: "Infra",
    items: [
      {
        q: "Quais ambientes estão disponíveis e como acessar?",
        a: "Três ambientes: Development (identity-api.develop.afya.systems), Staging (identity-api.staging.afya.systems) e Production (identity-api.afya.systems). Cada ambiente tem credenciais próprias. Solicite acesso ao time Foundation."
      },
      {
        q: "Qual o fluxo de autenticação (tokens, refresh, expiração)?",
        a: "Authorization Code Flow + PKCE. Access tokens expiram em 1h, refresh tokens em 30d. Tokens são JWT RS256 — valide via JWKS público em /.well-known/jwks.json. Refresh com grant_type=refresh_token no endpoint /auth/token."
      },
      {
        q: "Como lidar com erros de autenticação?",
        a: "401 = token expirado (faça refresh). 403 = sem permissão (verifique scopes). 409 = conflito de registro. 429 = rate limit (5 req/min no login, 100/min global). Todos os erros retornam JSON com código e mensagem descritiva."
      },
      {
        q: "Qual o SLA e disponibilidade do serviço?",
        a: "O SSO é classificado como sistema de super-alta criticidade. Target de 99.9% uptime. Monitorado via OpenTelemetry com dashboards dedicados. Incidentes críticos são comunicados via Slack #sso-status."
      },
    ],
  },
  {
    category: "Suporte",
    items: [
      {
        q: "Quem contatar para suporte?",
        a: "Time Foundation — canal Slack #sso-suporte para dúvidas técnicas. Para bugs, abra issue no repositório. Para mudanças de escopo ou novas integrações, agende reunião com o gestor do time (Guilherme ou Pan)."
      },
      {
        q: "Como acompanhar mudanças no SSO (changelog)?",
        a: "Acompanhe o portal de Changelog (sso-changelog) para releases e breaking changes. Webhooks podem ser configurados no console admin para notificar sua aplicação sobre mudanças de configuração."
      },
      {
        q: "O SSO cobre autenticação de funcionários (ServiceNow, etc.)?",
        a: "Não. O SSO é focado em usuários de produtos (alunos, médicos, profissionais de saúde). Autenticação corporativa de funcionários está fora do escopo atual. Para isso, consulte o time de TI corporativa."
      },
      {
        q: "Posso testar OTP sem enviar email/SMS real?",
        a: "Sim! No ambiente de development, o endpoint POST /auth/test/get-otp-code retorna o código OTP diretamente, sem envio real. Este endpoint só está disponível quando TEST_ONLY mode está ativo."
      },
    ],
  },
];

export default function Faq() {
  const [search, setSearch] = useState("");
  const [openItems, setOpenItems] = useState(new Set());

  const toggle = (key) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const filtered = FAQ_DATA.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      !search ||
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(cat => cat.items.length > 0);

  const total = FAQ_DATA.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">FAQ Técnico</h1>
        <p className="text-slate-400">{total} perguntas frequentes organizadas por categoria.</p>
      </div>

      {/* Search */}
      <div className="relative animate-slide-up-delayed">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Buscar perguntas..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl glass text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-blue-500/30 transition-colors"
        />
      </div>

      {/* Categories */}
      <div className="space-y-6 animate-slide-up-delayed-2">
        {filtered.map(cat => (
          <div key={cat.category}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{cat.category}</span>
              <span className="text-[10px] text-slate-600">{cat.items.length}</span>
            </div>
            <div className="space-y-2">
              {cat.items.map((item, idx) => {
                const key = `${cat.category}-${idx}`;
                const isOpen = openItems.has(key);
                return (
                  <div key={key} className="bento-card overflow-hidden">
                    <button
                      onClick={() => toggle(key)}
                      className="w-full flex items-center justify-between px-5 py-3.5 text-left"
                    >
                      <span className="text-sm font-medium text-slate-200 pr-4">{item.q}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`accordion-content ${isOpen ? "open" : ""}`}>
                      <div className="overflow-hidden">
                        <div className="px-5 pb-4 pt-0">
                          <p className="text-sm text-slate-400 leading-relaxed">{item.a}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
