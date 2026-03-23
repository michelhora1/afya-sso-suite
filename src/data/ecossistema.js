import { getMetaDescriptions } from "../utils/pesquisaLoader";

const BASE = [
  {
    name: "iClinic",
    logo: "https://iclinic.com.br/favicon.ico",
    url: "https://iclinic.com.br/",
    description: "Software médico com gestão clínica, prontuário eletrônico e conformidade LGPD.",
    actions: [{ label: "Abrir", href: "https://iclinic.com.br/" }],
    roleTargets: ["profissional", "gestor"],
  },
  {
    name: "Glic",
    logo: "https://gliconline.net/wp-content/uploads/2024/08/LogoApp.png",
    url: "https://gliconline.net/",
    description: "App de saúde para diabetes e condições crônicas: registros, lembretes e relatórios.",
    actions: [{ label: "Abrir", href: "https://gliconline.net/" }],
    roleTargets: ["profissional"],
  },
  {
    name: "Whitebook",
    logo: "https://whitebook.pebmed.com.br/images/whitebook-logo-white.webp",
    url: "https://whitebook.pebmed.com.br/planos",
    description: "Solução #1 para decisões clínicas, conteúdos e ferramentas baseadas em evidências.",
    actions: [{ label: "Abrir", href: "https://whitebook.pebmed.com.br/planos" }],
    roleTargets: ["profissional", "gestor"],
  },
  {
    name: "Medcel",
    logo: "https://cdn.prod.website-files.com/6596e8409bd188acc9bbb5c1/672934b3010dc6fd727b6f21_logo-medcel-viewbox.svg",
    url: "https://medcel.com.br/",
    description: "Preparação para Residência Médica com metodologia PACE e foco em resultados.",
    actions: [{ label: "Abrir", href: "https://medcel.com.br/" }],
    roleTargets: ["aluno"],
  },
  {
    name: "Afya Educação Médica",
    logo: "https://cdn.prod.website-files.com/647e410aa35e6ce70fed96c9/64db5a6e04ce1045dd109fa7_AFYA%20EDU%20MED_NEG%20HOR.png",
    url: "https://educacaomedica.afya.com.br/",
    description: "Pós-graduação médica com estrutura de ponta e corpo docente renomado.",
    actions: [{ label: "Abrir", href: "https://educacaomedica.afya.com.br/" }],
    roleTargets: ["aluno"],
  },
  {
    name: "Portal Afya",
    logo: "https://portal.afya.com.br/images/logos/logo-portal.svg",
    url: "https://portal.afya.com.br/",
    description: "Conteúdo médico e notícias por especialidade, com personalização de temas.",
    actions: [{ label: "Abrir", href: "https://portal.afya.com.br/" }],
    roleTargets: ["aluno", "profissional"],
  },
  {
    name: "Afya Pós-graduação",
    logo: "https://cdn.prod.website-files.com/649d8bab74af97091fdaa43e/64a3028df7e3b58f53d7f073_Logo-novo-Afya.png",
    url: "https://www.afya.com.br/pos-graduacao",
    description: "Maior pós-graduação médica do Brasil: educação continuada e presença nacional.",
    actions: [{ label: "Abrir", href: "https://www.afya.com.br/pos-graduacao" }],
    roleTargets: ["aluno"],
  },
  {
    name: "Afya Papers",
    logo: "https://cdn.prod.website-files.com/66d0e7a96b98d86958f637ca/66d0e7a96b98d86958f6398c_AFYA-PAPERS-logo%20(1).svg",
    url: "https://papers.afya.com.br/",
    description: "Preparação para provas de títulos e atualização das especialidades médicas.",
    actions: [{ label: "Abrir", href: "https://papers.afya.com.br/" }],
    roleTargets: ["aluno"],
  },
  {
    name: "RX PRO",
    logo: "https://rxpro.com.br/_next/static/media/logo.8bcb9f7c.svg",
    url: "https://rxpro.com.br/",
    description: "Canal interativo entre laboratórios e médicos, entrega de amostras e conteúdo.",
    actions: [{ label: "Abrir", href: "https://rxpro.com.br/" }],
    roleTargets: ["gestor", "profissional"],
  },
];

export function getEcosistema() {
  const metas = getMetaDescriptions();
  return BASE.map((c) => ({
    ...c,
    description: metas[c.name] && metas[c.name].length ? metas[c.name] : c.description,
  }));
}

export const ECOSISTEMA = BASE;
