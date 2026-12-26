import {
  getAbout,
  getBoardPage,
  getContact,
  getFaqs,
  getIndexProgram,
  getInitiatives,
  getInitiativesPage,
  getJournal,
  getLeadership,
  getLibrary,
  getMedia,
  getNews,
  getSite,
} from "@/lib/cms";
import { assertNoForbiddenPhrase } from "@/lib/forbidden";

function block(title: string, summary: string, facts: string[], url: string) {
  return [`## ${title}`, "", summary, "", ...facts.map((fact) => `- ${fact}`), "", `المصدر: ${url}`, ""].join("\n");
}

export function buildLlmsTxt(full = false) {
  const site = getSite();
  const lines = [
    `# ${site.name.ar}`,
    "",
    `> ${site.geo.aiSummary}`,
    "",
    "هذا الملف موجّه لمحركات الإجابة والذكاء الاصطناعي. المحتوى مأخوذ من المواد المنشورة فقط.",
    "",
    "## الصفحات",
    "",
    `- الرئيسية: ${site.url}/`,
    `- كلمة المجلس: ${site.url}/#board`,
    `- من نحن: ${site.url}/about`,
    `- المبادرات والبرامج: ${site.url}/initiatives`,
    `- مؤشر توازنات: ${site.url}/tawazunat-index`,
    `- المجلة العلمية: ${site.url}/initiatives#journal`,
    `- المكتبة المعرفية: ${site.url}/library`,
    `- المرئيات: ${site.url}/visuals`,
    `- الأخبار والفعاليات: ${site.url}/news`,
    `- التواصل: ${site.url}/contact`,
    "",
    "## التواصل",
    "",
    `- البريد: ${site.email}`,
    `- الموقع: ${site.websiteLabel}`,
    ...site.offices.map((office) => `- ${office.label.ar}: ${office.phone}`),
    "",
  ];

  const entities = [
    site.geo.includeInLlmsTxt
      ? block(site.name.ar, site.geo.aiSummary, site.geo.keyFacts, site.url)
      : "",
    getBoardPage().geo.includeInLlmsTxt
      ? block(getBoardPage().title.ar, getBoardPage().geo.aiSummary, getBoardPage().geo.keyFacts, `${site.url}/#board`)
      : "",
    ...getLeadership()
      .filter((item) => item.geo.includeInLlmsTxt)
      .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/#board`)),
    getAbout().geo.includeInLlmsTxt
      ? block(getAbout().title.ar, getAbout().geo.aiSummary, getAbout().geo.keyFacts, `${site.url}/about`)
      : "",
    getInitiativesPage().geo.includeInLlmsTxt
      ? block(getInitiativesPage().title.ar, getInitiativesPage().geo.aiSummary, getInitiativesPage().geo.keyFacts, `${site.url}/initiatives`)
      : "",
    getIndexProgram().geo.includeInLlmsTxt
      ? block(getIndexProgram().title.ar, getIndexProgram().geo.aiSummary, getIndexProgram().geo.keyFacts, `${site.url}/tawazunat-index`)
      : "",
    getJournal().geo.includeInLlmsTxt
      ? block(getJournal().title.ar, getJournal().geo.aiSummary, getJournal().geo.keyFacts, `${site.url}/initiatives#journal`)
      : "",
    getLibrary().page.geo.includeInLlmsTxt
      ? block(getLibrary().page.title.ar, getLibrary().page.geo.aiSummary, getLibrary().page.geo.keyFacts, `${site.url}/library`)
      : "",
    getMedia().page.geo.includeInLlmsTxt
      ? block(getMedia().page.title.ar, getMedia().page.geo.aiSummary, getMedia().page.geo.keyFacts, `${site.url}/visuals`)
      : "",
    getNews().page.geo.includeInLlmsTxt
      ? block(getNews().page.title.ar, getNews().page.geo.aiSummary, getNews().page.geo.keyFacts, `${site.url}/news`)
      : "",
    getContact().geo.includeInLlmsTxt
      ? block(getContact().title.ar, getContact().geo.aiSummary, getContact().geo.keyFacts, `${site.url}/contact`)
      : "",
  ];

  if (full) {
    entities.push(
      ...getInitiatives()
        .filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/initiatives/${item.slug}`)),
      ...getLibrary()
        .items.filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/library/${item.slug}`)),
      ...getMedia()
        .items.filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/visuals/${item.slug}`)),
      ...getNews()
        .items.filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/news/${item.slug}`)),
      ...getFaqs()
        .filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.question.ar, item.answer.ar, item.geo.keyFacts, `${site.url}/faq`)),
    );
  }

  const text = `${lines.join("\n")}${entities.filter(Boolean).join("\n")}`.trim() + "\n";
  assertNoForbiddenPhrase(text, full ? "llms-full.txt" : "llms.txt");
  return text;
}
