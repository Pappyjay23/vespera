export type SectionId = "hero" | "discovery" | "craft";

export type NavigationTarget =
  | { section: "hero" }
  | { section: "discovery"; act?: number }
  | { section: "craft" };

type NavigationHandler = (target: NavigationTarget) => boolean;

let handler: NavigationHandler | null = null;

export function registerNavigationHandler(next: NavigationHandler) {
  handler = next;
  return () => {
    if (handler === next) handler = null;
  };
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
        : null;
  if (!selector) return;

  requestAnimationFrame(() => {
    const heading = document.querySelector<HTMLElement>(selector);
    heading?.focus({ preventScroll: true });
  });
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
    } else {
      let selector: string | null = null;

      if (target.section === "discovery") {
        if (typeof target.act === "number") {
          const id = stackedChamberIds[target.act];
          selector = id && document.getElementById(id) ? `#${id}` : "#discovery";
        } else {
          selector = "#discovery";
        }
      } else if (target.section === "craft") {
        selector = "#craft";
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

  if (target.section === "craft") return;
  focusHeading(target.section);
}
