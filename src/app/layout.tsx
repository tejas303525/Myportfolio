import type {Metadata, Viewport} from "next";
import type {ReactNode} from "react";
import "@fontsource-variable/montserrat";
import "./globals.css";
import {site} from "@/data/site";

const title = `${site.name} | IT Operations Manager and full-stack developer`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: {canonical: "/"},
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: site.description,
    images: [{url: "/og.png", width: 1200, height: 630, alt: site.name}]
  },
  twitter: {card: "summary_large_image", title, description: site.description},
  manifest: "/manifest.json",
  icons: {
    icon: [
      {url: "/favicon-32x32.png", sizes: "32x32", type: "image/png"},
      {url: "/favicon-16x16.png", sizes: "16x16", type: "image/png"}
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png"
  }
};

export const viewport: Viewport = {
  themeColor: [{color: "#efe4d2"}]
};

// Kept in <body>: Netlify adds a comment to <head>, and a script of ours there
// then fails to hydrate, which makes React rebuild the page and lose the theme.
// Runs before paint so the saved theme never flashes. Same storage key as the
// previous version of the site, so returning visitors keep their choice.
const theme = `try{document.documentElement.classList.toggle("dark",localStorage.getItem("isDark")==="true")}catch(e){}`;

export default function Layout({children}: {children: ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{__html: theme}} />
        {children}
      </body>
    </html>
  );
}
