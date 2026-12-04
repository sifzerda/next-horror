import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import UCBanner from "@/components/UnderConstruction";

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <UCBanner />
      <div className="flex flex-col sm:flex-row pt-28">
        <aside className="w-full sm:w-64 bg-gray-100 dark:bg-gray-900 p-6">
          <Sidebar />
        </aside>
        <main className="flex-1 p-4 sm:px-6 flex flex-col gap-8 items-center sm:items-start pb-28">
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
}
