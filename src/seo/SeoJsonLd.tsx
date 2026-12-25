import { pageSchema } from "./schema";
import type { SeoPath } from "./metadata";

/** Server component. Put one on each page: <SeoJsonLd path="/platform/watchhub" /> */
export function SeoJsonLd({ path }: { path: SeoPath }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema(path)).replace(/</g, "\\u003c") }}
    />
  );
}
