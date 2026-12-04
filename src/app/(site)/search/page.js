import { Suspense } from "react";
import SearchResults from "./results";

export default function SearchPage() {
  return <Suspense fallback={<p role="status">Loading search...</p>}><SearchResults /></Suspense>;
}
