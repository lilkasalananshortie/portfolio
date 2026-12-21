import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/portfolio/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mhaku Jose Manalili | Student Developer Portfolio",
  description:
    "BSIT student at STI College Balagtas building web, mobile and desktop apps with React, React Native, Laravel, Next.js and C#.",
  keywords: [
    "Mhaku Jose Manalili",
    "student developer",
    "portfolio",
    "React",
    "TypeScript",
    "Next.js",
    "React Native",
    "Laravel",
    "web development",
    "Philippines",
    "STI Balagtas",
  ],
  authors: [{ name: "Mhaku Jose Manalili" }],
  icons: { icon: "/logo.svg" },
  metadataBase: new URL("https://portfolio-mu-blond-83.vercel.app"),
  openGraph: {
    title: "Mhaku Jose Manalili | Developer Portfolio",
    description:
      "BSIT student building web, mobile and desktop apps. Capstone: E-ChatCo, a jeepney tracking and cashless fare system.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
