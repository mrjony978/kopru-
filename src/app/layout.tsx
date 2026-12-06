import type { Metadata, Viewport } from "next";
import Link from "next/link";
import AccountButton from "@/components/AccountButton";
import AccountSync from "@/components/AccountSync";
import BottomNav from "@/components/BottomNav";
import BrandMark from "@/components/BrandMark";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import ThemeToggle from "@/components/ThemeToggle";
import Yordamchi from "@/components/Yordamchi";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Köprü",
    template: "%s · Köprü",
  },
  description: "Turk tilini o'zbek tilida o'rganing: B2 darslari, takror tizimi, talaffuz va mashqlar.",
  applicationName: "Köprü",
  appleWebApp: {
    capable: true,
    title: "Köprü",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0716",
  width: "device-width",
  initialScale: 1,
};

// Sahifa ochilishidan oldin rejimni qo'yadi, shunda oq-qora "miltillash" bo'lmaydi.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('kopru-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <header className="brand-bar">
          <div className="brand-row">
            <Link href="/" className="brand">
              <BrandMark size={36} />
              <span className="brand-text">
                <span className="display brand-name">Köprü</span>
                <span className="brand-sub">Turkcha · O'zbekcha</span>
              </span>
            </Link>
            <div className="header-actions">
              <ThemeToggle />
              <AccountButton />
            </div>
          </div>
        </header>
        <main className="page">{children}</main>
        <footer className="site-footer">
          <p>© 2026 Xudoyberganov Jahongir. Barcha huquqlar himoyalangan.</p>
        </footer>
        <Yordamchi />
        <BottomNav />
        <ServiceWorkerRegister />
        <AccountSync />
      </body>
    </html>
  );
}
