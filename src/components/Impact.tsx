import "./Impact.css";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { metrics } from "../data/profile";
import { useI18n } from "../i18n/I18nContext";
import { prefersReducedMotion } from "../motion/prefersReducedMotion";
import SectionHeader from "./SectionHeader";
import { Dimension } from "./Notes";

gsap.registerPlugin(ScrollTrigger);

const Impact = () => {
  const { t, l, lang } = useI18n();
  const listRef = useRef<HTMLOListElement>(null);
  const format = (n: number) => n.toLocaleString(lang === "pt" ? "pt-BR" : "en-US");

  // Count the numbers up when the band scrolls into view
  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      for (const el of list.querySelectorAll<HTMLElement>("[data-count]")) {
        const end = Number(el.dataset.count);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.v).toLocaleString(document.documentElement.lang);
          },
        });
      }
    }, list);
    return () => ctx.revert();
  }, [lang]);

  return (
    <section id="impact" className="impact" aria-labelledby="impact-title" data-scene="impact">
      <div className="container">
        <SectionHeader id="impact" label={t.impact.label} title={t.impact.title} />
        <ol className="impact-list" ref={listRef}>
          {metrics.map((m, i) => (
            <li key={m.value} className="impact-item" data-reveal data-reveal-delay={String(i * 0.08)}>
              <span className="mono impact-index" aria-hidden="true">
                {String.fromCharCode(65 + i)}
              </span>
              <p className="impact-value">
                <span className="sr-only">
                  {m.prefix}
                  {format(m.value)}
                  {m.suffix} {l(m.label)}
                </span>
                <span aria-hidden="true">
                  {m.prefix && <span className="impact-affix">{m.prefix}</span>}
                  <span data-count={m.value}>{format(m.value)}</span>
                  {m.suffix && <span className="impact-affix">{m.suffix}</span>}
                </span>
              </p>
              <Dimension className="impact-dimension">{l(m.source)}</Dimension>
              <p className="impact-label" aria-hidden="true">
                {l(m.label)}
              </p>
            </li>
          ))}
        </ol>
        <p className="hand impact-note" aria-hidden="true">
          ↑ {t.impact.note}
        </p>
      </div>
    </section>
  );
};

export default Impact;
