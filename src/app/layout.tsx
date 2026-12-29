import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/figtree/wght.css";
import "@fontsource-variable/alexandria/wght.css";
import "./globals.css";
import { siteEmail, siteUrl, socialLinks } from "@/lib/site";

const title = "Mohamed Ahmed | Software Engineer";
const description =
  "I'm a full-stack software engineer in Cairo. I build web apps with React, Next.js, Node.js and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Ahmed",
  jobTitle: "Full-stack Software Engineer",
  email: `mailto:${siteEmail}`,
  url: siteUrl,
  sameAs: socialLinks,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
