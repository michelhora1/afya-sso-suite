import iclinicMd from "../../pesquisa/iclinic.md?raw";
import glicMd from "../../pesquisa/glic.md?raw";
import afyaPosMd from "../../pesquisa/afya-pos-graduacao.md?raw";
import rxproMd from "../../pesquisa/rxpro.md?raw";
import portalAfyaMd from "../../pesquisa/portal-afya.md?raw";
import medcelMd from "../../pesquisa/medcel.md?raw";
import medicalharbourMd from "../../pesquisa/medicalharbour.md?raw";
import whitebookMd from "../../pesquisa/whitebook-planos.md?raw";
import educacaoMedicaMd from "../../pesquisa/educacao-medica-afya.md?raw";
import papersMd from "../../pesquisa/afya-papers.md?raw";

function extractMeta(md) {
  const m = md.match(/Meta descrição:\s*(.+)/i);
  return m ? m[1].trim() : "";
}

export function getMetaDescriptions() {
  return {
    iClinic: extractMeta(iclinicMd),
    Glic: extractMeta(glicMd),
    "Afya Pós-graduação": extractMeta(afyaPosMd),
    "Afya Educação Médica": extractMeta(educacaoMedicaMd),
    "Portal Afya": extractMeta(portalAfyaMd),
    Medcel: extractMeta(medcelMd),
    "Medical Harbour": extractMeta(medicalharbourMd),
    Whitebook: extractMeta(whitebookMd),
    "Afya Papers": extractMeta(papersMd),
    "RX PRO": extractMeta(rxproMd),
  };
}
