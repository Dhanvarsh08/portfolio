import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhanvarshinie Rajan — Software Engineer & AI Researcher",
  description:
    "Portfolio of Dhanvarshinie Rajan — software engineer and researcher working on LLM-based code generation, requirements engineering, and human-robot interaction.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}
