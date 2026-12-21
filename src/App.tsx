import { useEffect } from "react";
import About from "./components/About";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Projects from "./components/Projects";
import SideRail from "./components/SideRail";
import Skills from "./components/Skills";
import useActiveSection from "./hooks/useActiveSection";
import useLegacyHashRedirect from "./hooks/useLegacyHashRedirect";
import { useI18n } from "./i18n/I18nContext";
import { initSmoothScroll, scrollToTarget } from "./motion/smoothScroll";
import { useReveal } from "./motion/useReveal";
import MapBackground from "./scene/MapBackground";
import { sectionIds } from "./sections";

/** Route every in-page link through the same scroll + focus logic */
function useInPageLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      scrollToTarget(target);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

function App() {
  const { t } = useI18n();
  const active = useActiveSection("main > section[id]");

  useEffect(() => initSmoothScroll(), []);
  useInPageLinks();
  useLegacyHashRedirect(sectionIds);
  useReveal();

  return (
    <>
      <div id="top" tabIndex={-1} />
      <a href="#main" className="skip-link">
        {t.a11y.skip}
      </a>
      <MapBackground />
      <Header active={active} />
      <SideRail active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Impact />
        <Experience />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
