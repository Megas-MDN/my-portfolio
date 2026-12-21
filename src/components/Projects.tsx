import "./Projects.css";
import { FaGithub } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import { projects } from "../data/projects";
import { useI18n } from "../i18n/I18nContext";
import SectionHeader from "./SectionHeader";

const Projects = () => {
  const { t, l } = useI18n();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const newTab = <span className="sr-only"> {t.a11y.opensInNewTab}</span>;

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title" data-scene="projects">
      <div className="container">
        <SectionHeader id="projects" label={t.projects.label} title={t.projects.title} intro={t.projects.intro} />

        <ul className="exhibits">
          {featured.map((project, i) => (
            <li key={project.title} data-reveal data-reveal-delay={String((i % 2) * 0.1)}>
              <article className="exhibit" aria-labelledby={`exhibit-${i}`}>
                <span className="exhibit-tab mono">
                  {t.projects.exhibit} <span className="exhibit-letter">{String.fromCharCode(65 + i)}</span>
                </span>
                <div className="exhibit-body">
                  <div className="exhibit-media">
                    <img src={project.imgsrc} alt="" loading="lazy" />
                  </div>
                  <h3 id={`exhibit-${i}`}>{project.title}</h3>
                  <p>{l(project.text)}</p>
                  <div className="exhibit-links">
                    <a href={project.view} target="_blank" rel="noreferrer" className="btn btn--ghost">
                      {t.projects.demo} <LuArrowUpRight aria-hidden="true" />
                      <span className="sr-only">: {project.title}</span>
                      {newTab}
                    </a>
                    <a href={project.source} target="_blank" rel="noreferrer" className="btn btn--ghost">
                      <FaGithub aria-hidden="true" /> {t.projects.source}
                      <span className="sr-only">: {project.title}</span>
                      {newTab}
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <h3 className="mono projects-more" data-reveal>
          {t.projects.moreTitle}
        </h3>
        <div className="contents" data-reveal>
          <table>
            <thead className="mono">
              <tr>
                <th scope="col">{t.projects.no}</th>
                <th scope="col">{t.projects.project}</th>
                <th scope="col">{t.projects.links}</th>
              </tr>
            </thead>
            <tbody>
              {rest.map((project, i) => (
                <tr key={project.title}>
                  <td className="contents-num">{String(featured.length + i + 1).padStart(2, "0")}</td>
                  <th scope="row">
                    <span className="contents-title">{project.title}</span>
                    <span className="contents-text">{l(project.text)}</span>
                  </th>
                  <td className="contents-links mono">
                    <a href={project.view} target="_blank" rel="noreferrer" className="link-underline">
                      {t.projects.demo}
                      <span className="sr-only">: {project.title}</span>
                      {newTab}
                    </a>
                    <a href={project.source} target="_blank" rel="noreferrer" className="link-underline">
                      {t.projects.source}
                      <span className="sr-only">: {project.title}</span>
                      {newTab}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Projects;
