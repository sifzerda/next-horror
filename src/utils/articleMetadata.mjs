import { getArticle } from "./articles.mjs";
import { SITE } from "./site.mjs";

export function articleMetadata(route) {
  const article = getArticle(route);
  if (!article) throw new Error(`Unknown article route: ${route}`);

  const title = route === "/" ? SITE.name : article.title;
  const description = article.description || (route === "/" ? SITE.description : `Explore ${article.title.toLowerCase()} in horror fiction writing with ${SITE.name}.`);
  const url = new URL(route, SITE.url).href;

  return {
    title: route === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: { index: !article.draft, follow: true },
    openGraph: {
      title: route === "/" ? title : `${title} | ${SITE.name}`,
      description,
      url,
      siteName: SITE.name,
      type: route === "/" ? "website" : "article"
    }
  };
}
