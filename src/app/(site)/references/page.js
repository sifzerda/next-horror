import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/references");

export default function References() {
  return <PlaceholderPage title={getArticle("/references").title} />;
}
