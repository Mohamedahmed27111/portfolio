import type { Metadata } from "next";
import { Barlow_Condensed, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamed Ahmed | Software Engineer",
  description:
    "Full-stack Software Engineer building production web apps with React, Next.js, Node.js, Express and PostgreSQL.",
  keywords: ["Software Engineer", "Full-Stack Developer", "React", "Next.js", "Node.js", "PostgreSQL", "Portfolio", "Mohamed Ahmed"],
};

// Sets the theme before first paint so there is no flash.
const themeScript = `try{document.documentElement.classList.add("js");var t=localStorage.getItem("theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
