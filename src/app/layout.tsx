import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_NAME } from "@/lib/cities";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AiReferralTracker } from "@/components/AiReferralTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://findwindowcleaners.com"),
  title: {
    default: `${SITE_NAME} | Phoenix Valley Window Cleaners`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Find Phoenix Valley window cleaners — trusted residential and commercial companies across Phoenix, Scottsdale, Mesa, and the Valley.",
  verification: {
    google: "RQ2ALrGxOswUIEKAXxVjKuBjnHULvShhTh3LqOEIlys",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} min-h-screen font-sans antialiased`}>
        <Header />
        <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-8">{children}</main>
        <Footer />
        <Analytics />
        <AiReferralTracker />
        <SpeedInsights />
      </body>
    </html>
  );
}
