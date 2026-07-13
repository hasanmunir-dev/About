import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hasan Munir — Professional Presentation",
  description:
    "Professional profile presentation of Hasan Munir, Full-Stack Software Engineer.",
  openGraph: {
    title: "Hasan Munir — Full-Stack Software Engineer",
    description:
      "Professional profile presentation for Hasan Munir, focused on Next.js, React, FastAPI, Supabase, and production-grade systems.",
    url: "https://about.hasanmunir.dev",
    siteName: "Hasan Munir",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasan Munir — Professional Presentation",
    description:
      "Full-Stack Software Engineer building production-grade web systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
