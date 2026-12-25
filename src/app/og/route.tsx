import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import pages from "@/seo/pages.json";

/** Share image for each page, in Intellve navy and cyan. Only accepts known page paths. */
export function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path") ?? "/";
  if (!Object.hasOwn(pages, path)) return new Response("Not found", { status: 404 });
  const page = pages[path as keyof typeof pages];
  const heading = page.eyebrow || page.label;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#093977", color: "white", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 34, color: "#7fd3f2" }}>{page.kind === "home" ? "Intellve MonitoringHub" : page.label}</div>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.12, maxWidth: 1000 }}>{heading}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 32, borderTop: "4px solid #1ba9d6", paddingTop: 28 }}>
          <div style={{ display: "flex" }}>Intellve</div>
          <div style={{ display: "flex", color: "#7fd3f2" }}>intellve.com</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } },
  );
}
