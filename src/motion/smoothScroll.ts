import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./prefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = -80;
let lenis: Lenis | null = null;

/** Smooth scrolling (skipped for reduced motion). Returns a cleanup function. */
export function initSmoothScroll(): () => void {
  if (prefersReducedMotion() || lenis) return () => {};
  lenis = new Lenis({ autoRaf: false });
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/**
 * Scroll to an element (or the top) and move keyboard focus there,
 * so in-page links behave the same with or without smooth scrolling.
 */
export function scrollToTarget(target: HTMLElement | "top") {
  const el = target === "top" ? document.getElementById("top") : target;
  if (lenis) {
    lenis.scrollTo(target === "top" ? 0 : target, { offset: target === "top" ? 0 : HEADER_OFFSET });
  } else if (target === "top") {
    window.scrollTo({ top: 0 });
  } else {
    target.scrollIntoView();
  }
  if (el) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}
