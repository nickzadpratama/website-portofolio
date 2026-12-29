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
  title: "Nickzad Pratama — Full Stack Developer",
  description:
    "Full Stack Developer specializing in the JavaScript and TypeScript ecosystem (React, Next.js, Node.js) with hands-on experience in Python automation and AI benchmark engineering.",
  keywords: [
    "Nickzad Pratama",
    "Full Stack Developer",
    "JavaScript",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full font-sans bg-white text-gray-900">{children}</body>
    </html>
  );
}
