import {
  getAbout,
  getFaqs,
  getIndexProgram,
  getInitiatives,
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
    ...getLeadership()
      .filter((item) => item.geo.includeInLlmsTxt)
      .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/#words`)),
    getAbout().geo.includeInLlmsTxt
      ? block(getAbout().title.ar, getAbout().geo.aiSummary, getAbout().geo.keyFacts, `${site.url}/#about`)
      : "",
    getIndexProgram().geo.includeInLlmsTxt
      ? block(getIndexProgram().title.ar, getIndexProgram().geo.aiSummary, getIndexProgram().geo.keyFacts, `${site.url}/#index`)
      : "",
    getJournal().geo.includeInLlmsTxt
      ? block(getJournal().title.ar, getJournal().geo.aiSummary, getJournal().geo.keyFacts, `${site.url}/#journal`)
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
        .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/media/${item.slug}`)),
      ...getNews()
        .items.filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.title.ar, item.geo.aiSummary, item.geo.keyFacts, `${site.url}/news/${item.slug}`)),
      ...getFaqs()
        .filter((item) => item.geo.includeInLlmsTxt)
        .map((item) => block(item.question.ar, item.answer.ar, item.geo.keyFacts, `${site.url}/faq`)),
    );
  } else {
    entities.push(
      block(
        "المبادرات والبرامج",
        "مبادرات وبرامج مركز توازنات المنشورة.",
        getInitiatives().map((item) => item.title.ar),
        `${site.url}/#initiatives`,
      ),
    );
  }

  const text = `${lines.join("\n")}${entities.filter(Boolean).join("\n")}`.trim() + "\n";
  assertNoForbiddenPhrase(text, full ? "llms-full.txt" : "llms.txt");
  return text;
}
