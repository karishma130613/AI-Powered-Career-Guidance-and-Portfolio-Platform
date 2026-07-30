import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Pathfolio AI — Your Intelligent Document Portfolio",
  description:
    "Upload certificates, resumes, projects, and documents. Pathfolio AI automatically organizes, connects, and retrieves everything using AI-powered intelligence.",
  keywords: "AI portfolio, document management, career portfolio, semantic search, knowledge graph",
  openGraph: {
    title: "Pathfolio AI",
    description: "Your documents become your intelligent digital identity.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
