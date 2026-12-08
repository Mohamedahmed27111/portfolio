import type { Metadata } from "next";
import { Barlow_Condensed, Instrument_Sans } from "next/font/google";
import { siteEmail, siteUrl, socialLinks } from "@/lib/site";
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
  metadataBase: new URL(siteUrl),
  title: "Mohamed Ahmed | Software Engineer",
  description:
    "Full-stack Software Engineer building production web apps with React, Next.js, Node.js, Express and PostgreSQL.",
  keywords: ["Software Engineer", "Full-Stack Developer", "React", "Next.js", "Node.js", "PostgreSQL", "Portfolio", "Mohamed Ahmed"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mohamed Ahmed | Software Engineer",
    description:
      "Full-stack Software Engineer building production web apps with React, Next.js, Node.js, Express and PostgreSQL.",
    url: siteUrl,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Mohamed Ahmed, Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Ahmed | Software Engineer",
    description:
      "Full-stack Software Engineer building production web apps with React, Next.js, Node.js, Express and PostgreSQL.",
    images: ["/opengraph-image"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Ahmed",
  jobTitle: "Software Engineer",
  email: siteEmail,
  sameAs: socialLinks,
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
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
