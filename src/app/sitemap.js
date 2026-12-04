import { SEARCHABLE_ARTICLES } from "../utils/articles.mjs";
import { SITE } from "../utils/site.mjs";

export default function sitemap() {
  return SEARCHABLE_ARTICLES.map(({ route }) => ({ url: new URL(route, SITE.url).href }));
}
