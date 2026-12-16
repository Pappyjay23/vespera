import type Lenis from "lenis";

export type SectionId = "hero" | "discovery" | "making" | "wear";

export type NavigationTarget =
  | { section: "hero" }
  | { section: "discovery"; act?: number }
  | { section: "making" }
  | { section: "wear" };

type NavigationHandler = (target: NavigationTarget) => boolean;

let handler: NavigationHandler | null = null;
let lenisInstance: Lenis | null = null;

export function registerNavigationHandler(next: NavigationHandler) {
  handler = next;
  return () => {
    if (handler === next) handler = null;
  };
}

export function registerLenis(instance: Lenis) {
  lenisInstance = instance;
  return () => {
    if (lenisInstance === instance) lenisInstance = null;
  };
}

export function getLenis() {
  return lenisInstance;
}

const stackedChamberIds = [
  "chamber-top",
  "chamber-heart",
  "chamber-base",
] as const;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function focusHeading(section: SectionId) {
  const selector =
    section === "hero"
      ? "#hero-heading"
      : section === "discovery"
        ? "#discovery-heading"
        : section === "making"
          ? "#making-heading"
          : "#wear-heading";

  requestAnimationFrame(() => {
    const heading = document.querySelector<HTMLElement>(selector);
    heading?.focus({ preventScroll: true });
  });
}

function anchorDocumentTop(element: HTMLElement) {
  const spacer = element.closest<HTMLElement>(".pin-spacer");
  const anchor = spacer ?? element;
  const margin =
    Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  return Math.max(
    0,
    anchor.getBoundingClientRect().top + window.scrollY - margin
  );
}

function scrollToAnchor(selector: string, reduced: boolean) {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) return false;
  const top = anchorDocumentTop(element);
  const lenis = getLenis();
  if (lenis && !reduced) {
    lenis.scrollTo(top, { duration: 1.4 });
  } else {
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }
  return true;
}

export function navigateToSection(
  target: NavigationTarget,
  options?: { reducedMotion?: boolean }
) {
  if (typeof window === "undefined") return;
  if (document.documentElement.dataset.entry === "film") return;

  const reduced = options?.reducedMotion ?? prefersReducedMotion();
  const handled = handler?.(target) ?? false;

  if (!handled) {
    if (target.section === "hero") {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    } else if (target.section === "making") {
      if (!scrollToAnchor("#making", reduced)) return;
    } else if (target.section === "wear") {
      if (!scrollToAnchor("#wear", reduced)) return;
    } else {
      let selector: string | null = null;

      if (typeof target.act === "number") {
        const id = stackedChamberIds[target.act];
        selector = id && document.getElementById(id) ? `#${id}` : "#discovery";
      } else {
        selector = "#discovery";
      }

      if (!selector) return;
      const element = document.querySelector<HTMLElement>(selector);
      if (!element) return;

      element.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  focusHeading(target.section);
}
