import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { BottomNav } from "@/components/bottom-nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AI Support Dashboard | Next.js 15 & Gemini AI",
    template: "%s | AI Support Dashboard",
  },
  description: "A professional Customer Support Dashboard powered by Next.js 15, Recharts, and Google Gemini AI for real-time sentiment analysis and chat insights.",
  keywords: ["Next.js 15", "Gemini AI", "Dashboard", "Customer Support", "Tailwind CSS", "Shadcn UI", "Recharts", "SaaS", "Dashboard UI"],
  authors: [{ name: "Ahmed ELBASHIER" }],
  creator: "Ahmed ELBASHIER",
  openGraph: {
    title: "AI Support Dashboard | Next.js 15 Portfolio",
    description: "Real-time AI customer support analytics & sentiment detection.",
    type: "website",
    locale: "en_US",
    siteName: "AI Support Dashboard",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Support Dashboard | Next.js 15",
    description: "A high-performance AI integration dashboard built with Next.js 15 and Gemini AI.",
    creator: "@ahmed_elbashier",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="flex min-h-[100dvh] bg-background text-foreground pb-16 md:pb-0">
          <div className="hidden md:flex">
            <Sidebar />
          </div>
          <div className="flex-1 flex flex-col min-w-0">
            <MobileNav />
            {children}
          </div>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
