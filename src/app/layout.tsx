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
    "Aspiring full-stack developer from the Philippines. Student at STI Balagtas, building web applications with React, TypeScript, Node.js, and more.",
  keywords: [
    "Mhaku Jose Manalili",
    "student developer",
    "portfolio",
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "web development",
    "Philippines",
    "STI Balagtas",
  ],
  authors: [{ name: "Mhaku Jose Manalili" }],
  icons: { icon: "/logo.svg" },
  // TODO: once deployed, add `metadataBase: new URL("https://your-domain")`
  // and an og-image so link previews on Facebook/LinkedIn show a card.
  openGraph: {
    title: "Mhaku Jose Manalili | Developer Portfolio",
    description:
      "Aspiring full-stack developer building modern web experiences. Student at STI Balagtas.",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
