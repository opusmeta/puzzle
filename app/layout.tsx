import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Puzzle — Run Nano Banana & Veo via One API",
  description:
    "Puzzle is an inference provider for Google's generative models — Nano Banana, Veo, Omni & Gemini — at prices significantly below market. No migration. Post-payment. Up to 30,000 RPM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <div className="mainFrame">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
