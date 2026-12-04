export const CATEGORY = {
  GENRE: "Genre and types",
  TECHNIQUES: "Horror writing techniques",
  GENERAL: "General and references"
};

export const ARTICLES = [
  { route: "/", title: "About", category: CATEGORY.GENERAL, sidebar: false },
  { route: "/genre", title: "Genre", category: CATEGORY.GENRE, draft: true },
  { route: "/types", title: "Types", category: CATEGORY.GENRE, draft: true },
  { route: "/techniques", title: "Techniques", category: CATEGORY.TECHNIQUES },
  { route: "/tropes", title: "Tropes", category: CATEGORY.TECHNIQUES, draft: true },
  { route: "/scarywords", title: "Scary Words", category: CATEGORY.TECHNIQUES, draft: true },
  { route: "/references", title: "References", category: CATEGORY.GENERAL, draft: true },
  { route: "/about", title: "About", category: CATEGORY.GENERAL, sidebar: false, draft: true },
  { route: "/contact", title: "Contact", category: CATEGORY.GENERAL, sidebar: false, draft: true }
];

export const ARTICLE_BY_ROUTE = new Map(ARTICLES.map(article => [article.route, article]));
export const ARTICLE_ROUTES = ARTICLES.map(article => article.route);
export const SEARCHABLE_ARTICLES = ARTICLES.filter(article => !article.draft);
export const SIDEBAR_LINKS = ARTICLES.filter(article => article.sidebar !== false).map(({ route, title }) => ({ href: route, label: title }));
export const TOPICS = Object.fromEntries(Object.values(CATEGORY).map(category => [category, ARTICLES.filter(article => article.category === category).map(article => article.route)]));

export function getArticle(route) {
  return ARTICLE_BY_ROUTE.get(route);
}

export function topicForRoute(route) {
  return getArticle(route)?.category || CATEGORY.GENERAL;
}
