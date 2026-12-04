import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/types");

export default function Types() {
  return <PlaceholderPage title={getArticle("/types").title} />;
}
