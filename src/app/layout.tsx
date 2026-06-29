import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chi-diep.github.io"),
  title: "Chi Phuong Diep | AI, Data Analytics, Research",
  description:
    "Portfolio of Chi Phuong Diep, MBA and M.S. AI & Business Analytics candidate focused on AI, data analytics, healthcare research, and decision intelligence.",
  openGraph: {
    title: "Chi Phuong Diep | AI, Data Analytics, Research",
    description: "AI, data analytics, research, leadership, and project case studies.",
    url: "https://chi-diep.github.io",
    siteName: "Chi Phuong Diep Portfolio",
    images: [{ url: "/images/hero-ai-analytics.png", width: 1200, height: 630 }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi Phuong Diep | AI, Data Analytics, Research",
    description: "AI, data analytics, research, leadership, and project case studies.",
    images: ["/images/hero-ai-analytics.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
