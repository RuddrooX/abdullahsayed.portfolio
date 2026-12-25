import "@fontsource-variable/onest";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ClickBurst } from "@/components/ClickBurst";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Song } from "@/components/Song";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, B2B and B2C sales`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", title: `${site.name}, B2B and B2C sales`, description: site.description, url: site.url, images: [{ url: `${site.url}preview.png`, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1a3a" };

const savedTheme = `try{const t=localStorage.getItem("as-theme");if(t==="dark")document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
        <main>{children}</main>
        <Footer />
        <Dock />
        <Song />
        <ClickBurst />
      </body>
    </html>
  );
}
