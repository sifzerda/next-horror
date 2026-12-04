import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import UCBanner from "@/components/UnderConstruction";

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <UCBanner />
      <div className="site-shell">
        <div className="site-sidebar">
          <Sidebar />
        </div>
        <main className="site-main">
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
}
