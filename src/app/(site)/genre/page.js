import PlaceholderPage from "@/components/PlaceholderPage";
import { getArticle } from "@/utils/articles.mjs";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/genre");

export default function Genre() {
  return <PlaceholderPage title={getArticle("/genre").title}>This article is under construction.</PlaceholderPage>;
}
