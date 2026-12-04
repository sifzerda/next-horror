import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";

export default function References() {
  return <PlaceholderPage title={getArticle("/references").title} />;
}
