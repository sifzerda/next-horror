import localFont from "next/font/local";
import "../../styles/globals.css";
import { SITE } from "../utils/site.mjs";

const amatic = localFont({
  src: [
    { path: "../fonts/amatic-sc-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/amatic-sc-latin-700-normal.woff2", weight: "700", style: "normal" }
  ],
  variable: "--font-amatic-sc", display: "swap", preload: false, adjustFontFallback: false
});

const rubik = localFont({
  src: [
    { path: "../fonts/rubik-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/rubik-latin-500-normal.woff2", weight: "500", style: "normal" }
  ],
  variable: "--font-rubik", display: "swap", preload: false
});

const sourceCodePro = localFont({
  src: "../fonts/source-code-pro-latin-400-normal.woff2", weight: "400", style: "normal",
  variable: "--font-source-code-pro", display: "swap", preload: false, adjustFontFallback: false
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_AU" }
};

export default function RootLayout({ children }) {
  return (
    <html lang={SITE.language} className={`${amatic.variable} ${rubik.variable} ${sourceCodePro.variable}`}>
      <body className="min-h-screen bg-white dark:bg-black text-black dark:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
