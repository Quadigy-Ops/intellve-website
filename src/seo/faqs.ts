import pages from "./pages.json";
import type { SeoPath } from "./metadata";

/** The "Quick Answers" section must render this list, so the visible FAQs and the schema always match. */
export const pageFaqs = (path: SeoPath): { q: string; a: string }[] => pages[path].faqs;
/** Short category line for the small text above the H1. Empty on legal pages. */
export const pageEyebrow = (path: SeoPath): string => pages[path].eyebrow;
