import type { Metadata } from "next";
import "./globals.css";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
