import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ClauseAI — AI Contract Review for Small Businesses",
  description:
    "Stop signing contracts you don't understand. ClauseAI uses AI to flag risky clauses, summarize in plain English, and suggest negotiation tactics — in seconds.",
  openGraph: {
    title: "ClauseAI — AI Contract Review for Small Businesses",
    description: "Instantly analyze any contract for risk. No lawyer required.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
