import { Suspense } from "react";
import SearchResults from "./results";

export const metadata = { title: "Search", robots: { index: false, follow: true } };

export default function SearchPage() {
  return <div className="search-page"><Suspense fallback={<p role="status">Loading search...</p>}><SearchResults /></Suspense></div>;
}
