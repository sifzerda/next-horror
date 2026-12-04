import PlaceholderPage from "@/components/PlaceholderPage";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/scarywords");

export default function ScaryWords() {
  return <PlaceholderPage title="Scary words" />;
}
