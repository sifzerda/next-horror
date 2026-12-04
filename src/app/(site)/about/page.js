import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";

export default function About() {
  return <PlaceholderPage title={getArticle("/about").title} />;
}
