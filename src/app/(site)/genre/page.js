import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";

export default function Genre() {
  return <PlaceholderPage title={getArticle("/genre").title}>This article is under construction.</PlaceholderPage>;
}
