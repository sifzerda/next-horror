import { readFile, rm } from "node:fs/promises";
import path from "node:path";
import * as pagefind from "pagefind";
import { SEARCHABLE_ARTICLES } from "../src/utils/articles.mjs";

const output = ".next/static/pagefind";
function check(errors) {
  if (errors?.length) throw new Error(errors.join("\n"));
}
function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const { index, errors } = await pagefind.createIndex({ rootSelector: "main", forceLanguage: "en", excludeSelectors: ["form", "button", "[data-pagefind-ignore]"] });
try {
  check(errors);
  if (!index) throw new Error("Unable to initialise Pagefind");
  for (const { route, title, category } of SEARCHABLE_ARTICLES) {
    const file = path.join(".next/server/app", `${route === "/" ? "index" : route.slice(1)}.html`);
    const html = await readFile(file, "utf8");
    if (!/<main\b/i.test(html)) throw new Error(`Missing article content: ${route}`);
    const content = html.replace(/<main\b/i, `<main data-pagefind-meta="title:${escapeAttribute(title)}" data-pagefind-filter="topic:${escapeAttribute(category)}"`);
    check((await index.addHTMLFile({ url: route, content })).errors);
    console.log(`Indexed ${route}`);
  }
  await rm(output, { recursive: true, force: true });
  check((await index.writeFiles({ outputPath: output })).errors);
  console.log(`Pagefind indexed ${SEARCHABLE_ARTICLES.length} pages.`);
} finally {
  await pagefind.close();
}
