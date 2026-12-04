import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/tropes");

export default function Tropes() {
  return <PlaceholderPage title={getArticle("/tropes").title} />;
}
