import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yuvrajzende.github.io"),
  title: "Yuvraj Zende · AI & Systems Engineer",
  description:
    "AI & Systems Engineer building production-grade agent systems, RAG pipelines, and ML workflows.",
  keywords: [
    "Yuvraj Zende",
    "AI Engineer",
    "Systems Engineer",
    "LangGraph",
    "RAG",
    "Machine Learning",
    "FastAPI",
    "Python",
    "Multi-Agent Systems",
  ],
  authors: [{ name: "Yuvraj Zende", url: "https://yuvrajzende.github.io" }],
  creator: "Yuvraj Zende",
  openGraph: {
    title: "Yuvraj Zende · AI & Systems Engineer",
    description:
      "AI & Systems Engineer building production-grade agent systems, RAG pipelines, and ML workflows.",
    url: "https://yuvrajzende.github.io",
    siteName: "Yuvraj Zende Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuvraj Zende · AI & Systems Engineer",
    description:
      "AI & Systems Engineer building production-grade agent systems, RAG pipelines, and ML workflows.",
    creator: "@yuvrajzende",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3EFE7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
