import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/about");

export default function About() {
  return <PlaceholderPage title={getArticle("/about").title} />;
}
