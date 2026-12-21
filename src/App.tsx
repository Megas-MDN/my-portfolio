import AboutContent from "./components/AboutContent";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import ProjectCard from "./components/ProjectCard";
import Section from "./components/Section";
import Social from "./components/Social";
import useLegacyHashRedirect from "./hooks/useLegacyHashRedirect";
import { sections } from "./sections";

const sectionIds = sections.map((s) => s.id);

function App() {
  useLegacyHashRedirect(sectionIds);

  return (
    <>
      {/* Focus target for "back to top" */}
      <div id="top" tabIndex={-1} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <NavBar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Section id="projects" title="Projects" subtitle="Check out some of my projects">
          <ProjectCard />
        </Section>
        <Section id="about" title="About" subtitle="I'm a front-end and full-stack developer in progress">
          <AboutContent />
        </Section>
        <Section id="contact" title="Contact" subtitle="Contact me on any of my social media">
          <Social />
        </Section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
