import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./prefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades/slides in every [data-reveal] element as it enters the viewport.
 * Content is visible by default; the animation only runs when motion is allowed.
 */
export function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      for (const el of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
        gsap.from(el, {
          y: 26,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: Number(el.dataset.revealDelay ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }
    });
    return () => ctx.revert();
  }, []);
}
