import "./MapBackground.css";
import { useEffect, useRef, useState } from "react";
import pointsUrl from "../assets/map/americas-points.bin?url";
import { experience } from "../data/experience";
import { HOME, places } from "../data/places";
import { useI18n } from "../i18n/I18nContext";
import useActiveSection from "../hooks/useActiveSection";
import { prefersReducedMotion } from "../motion/prefersReducedMotion";
import type { MapLabel, MapScene } from "./MapScene";
import type { SceneName } from "./keyframes";

const placeNames: Record<string, { en: string; pt: string }> = {
  montevideo: { en: "Montevideo", pt: "Montevidéu" },
};

function supportsWebGL(): boolean {
  if (typeof WebGLRenderingContext === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fixed, decorative dotted map behind the whole page. Driven by [data-scene] elements. */
function MapBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<MapScene | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(() =>
    supportsWebGL() ? "loading" : "fallback",
  );
  const active = useActiveSection("[data-scene]", "data-scene");
  const { t, l, lang } = useI18n();

  // Create the scene once, after the page has painted
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !supportsWebGL()) return;
    let cancelled = false;
    (async () => {
      try {
        const [{ MapScene, parsePoints }, buffer] = await Promise.all([
          import("./MapScene"),
          fetch(pointsUrl).then((r) => r.arrayBuffer()),
        ]);
        if (cancelled) return;
        sceneRef.current = new MapScene(container, parsePoints(buffer), {
          reducedMotion: prefersReducedMotion(),
          mobile: window.innerWidth < 768,
        });
        setStatus("ready");
      } catch (err) {
        console.error(err);
        if (!cancelled) setStatus("fallback");
      }
    })();
    return () => {
      cancelled = true;
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (status === "ready" && active) sceneRef.current?.go(active as SceneName);
  }, [active, status]);

  useEffect(() => {
    if (status !== "ready") return;
    const labels: MapLabel[] = [
      { place: HOME, text: `${places[HOME].name} · ${t.experience.homeNote}`, kind: "home" },
    ];
    const seen = new Set<string>();
    experience.forEach((job, i) => {
      // One label per city: show the first job that lands there
      if (seen.has(job.place)) return;
      seen.add(job.place);
      const name = placeNames[job.place] ? l(placeNames[job.place]) : places[job.place].name;
      labels.push({ place: job.place, text: `${name} · ${job.start.slice(0, 4)}`, kind: "arc", arc: i });
    });
    sceneRef.current?.setLabels(labels);
  }, [status, lang, t, l]);

  useEffect(() => {
    if (status !== "ready") return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      sceneRef.current?.setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [status]);

  return <div ref={containerRef} className={`map-bg map-bg--${status}`} aria-hidden="true" />;
}

export default MapBackground;
