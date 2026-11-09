import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamed Ahmed | Software Engineer",
  description:
    "Full-stack Software Engineer building production web apps with React, Next.js, Node.js, Express and PostgreSQL.",
  keywords: ["Software Engineer", "Full-Stack Developer", "React", "Next.js", "Node.js", "PostgreSQL", "Portfolio", "Mohamed Ahmed"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
