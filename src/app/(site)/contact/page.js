import PlaceholderPage from "@/components/PlaceholderPage";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/contact");

export default function Contact() {
  return <PlaceholderPage title="Contact Us" />;
}
