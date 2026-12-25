import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { DotStage } from "@/components/DotStage";
import { site } from "@/data/site";
import "./globals.css";

const onest = localFont({ src: "../../node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2", weight: "100 900", variable: "--onest", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", title: `${site.name}, ${site.title}`, description: site.description, url: site.url, images: [{ url: `${site.url}preview.png`, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1a3a" };

const savedTheme = `try{const t=localStorage.getItem("as-theme");if(t==="dark")document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={onest.variable} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
        <main>{children}</main>
        <Footer />
        <Dock />
        <DotStage />
      </body>
    </html>
  );
}
