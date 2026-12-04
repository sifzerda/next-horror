import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";

export default function Types() {
  return <PlaceholderPage title={getArticle("/types").title} />;
}
