import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const mona = localFont({ src: "./fonts/MonaSans.woff2", weight: "200 900", variable: "--font-mona", declarations: [{ prop: "font-stretch", value: "75% 125%" }] });
const jetbrains = localFont({ src: "./fonts/JetBrainsMono-Regular.woff2", weight: "400", variable: "--font-jb", preload: false });

const title = "Bastian Altamirano | Software Engineer, Applied AI & Automation";
const description = "Building software, automating workflows, integrating AI. Products, AI agents, MCP, Python and TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-seven-dusky-80.vercel.app"),
  title,
  description,
  authors: [{ name: "Bastian Altamirano" }],
  openGraph: { title, description, type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mona.variable} ${jetbrains.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
