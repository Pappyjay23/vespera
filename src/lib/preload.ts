import { introShots } from "./entry-content";

/**
 * Warm the browser cache for the three film stills. The frames are served
 * unoptimized by next/image, so these raw URLs are the exact URLs the film
 * requests. Call before replaying the film or on slow-network prefetch.
 */
export function preloadFilmFrames() {
  if (typeof document === "undefined") return;

  introShots.forEach((shot, index) => {
    const existing = document.head.querySelector<HTMLLinkElement>(
      `link[rel="preload"][as="image"][href="${shot.image}"]`
    );
    if (existing) return;

    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = shot.image;
    link.setAttribute("fetchpriority", index === 0 ? "high" : "low");
    document.head.appendChild(link);
  });
}
