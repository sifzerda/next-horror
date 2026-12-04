import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";

export default function Tropes() {
  return <PlaceholderPage title={getArticle("/tropes").title} />;
}
