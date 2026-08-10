import type { Metadata } from "next";
import "./globals.css";

const title = "Mohamed Achkari Begdouri — Software Engineer";
const description =
  "Software engineer turning difficult problems into complete working systems, from interface and services to data, infrastructure, AI and networks.";
const defaultSiteOrigin = "https://mohamed-achkari-portfolio.dark996854.chatgpt.site";

function resolveSiteOrigin(): string {
  const candidate = process.env.NEXT_PUBLIC_SITE_URL;
  if (!candidate) return defaultSiteOrigin;

  try {
    const url = new URL(candidate);
    const isLocalHttp =
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1");
    const isProductionHttps = url.protocol === "https:";
    const isOriginOnly =
      url.username === "" &&
      url.password === "" &&
      (url.pathname === "/" || url.pathname === "") &&
      url.search === "" &&
      url.hash === "";

    return (isLocalHttp || isProductionHttps) && isOriginOnly
      ? url.origin
      : defaultSiteOrigin;
  } catch {
    return defaultSiteOrigin;
  }
}

const siteOrigin = resolveSiteOrigin();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  applicationName: "Mohamed Achkari Begdouri Portfolio",
  openGraph: {
    type: "website",
    title,
    description,
    url: siteOrigin,
    siteName: "Mohamed Achkari Begdouri",
    images: [
      {
        url: new URL("/og.png", siteOrigin).toString(),
        width: 1536,
        height: 1024,
        alt: "Mohamed Achkari Begdouri — Software Engineer. The Throughline: from difficult problem to working system.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL("/og.png", siteOrigin).toString()],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
