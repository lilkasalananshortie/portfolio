import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Mhaku Jose Manaliil | Student Developer Portfolio",
  description:
    "Aspiring full-stack developer from the Philippines. Student at STI Balagtas, building web applications with React, TypeScript, Node.js, and more.",
  keywords: [
    "Mhaku Jose Manaliil",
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
  authors: [{ name: "Mhaku Jose Manaliil" }],
  openGraph: {
    title: "Mhaku Jose Manaliil | Developer Portfolio",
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
        {children}
      </body>
    </html>
  );
}
