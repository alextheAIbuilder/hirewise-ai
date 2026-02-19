import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HireWise AI — Hire Smarter with AI-Powered Recruiting",
  description:
    "AI-powered recruiting platform. Screen 1,000 resumes in seconds, eliminate bias, and auto-schedule interviews. 60% faster hiring, 3x better quality hires.",
  keywords:
    "AI recruiting, resume screening, bias detection, auto scheduling, HR software, talent acquisition",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
