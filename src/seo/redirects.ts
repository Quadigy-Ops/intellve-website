import data from "./redirect-map.json";

/**
 * Set to true only when every destination under /resources in redirect-map.json returns 200.
 * false: old posts go to the closest live page with a temporary (307) redirect.
 * true:  old posts go to their new /resources address with a permanent (308) redirect.
 */
export const RESOURCES_LIVE = false;

export const seoRedirects = [
  ...data.permanent.map((r) => ({ source: r.source, destination: r.destination, permanent: true })),
  ...data.resources.map((r) => ({
    source: r.source,
    destination: RESOURCES_LIVE ? r.destination : r.until,
    permanent: RESOURCES_LIVE,
  })),
];
