import type { Metadata } from "next";
import pages from "./pages.json";

export const SITE = "https://intellve.com";
export type SeoPath = keyof typeof pages;

/** Use in each page: export const metadata = pageMetadata("/platform/watchhub") */
export function pageMetadata(path: SeoPath): Metadata {
  const page = pages[path];
  const url = path === "/" ? SITE : SITE + path;
  const image = {
    url: `${SITE}/og?path=${encodeURIComponent(path)}`,
    width: 1200,
    height: 630,
    alt: page.title,
  };
  return {
    // "absolute" stops the layout template adding "| Intellve" a second time
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Intellve",
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
  };
}
