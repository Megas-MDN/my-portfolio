import "./About.css";
import { education, spokenLanguages } from "../data/profile";
import { useI18n } from "../i18n/I18nContext";
import SectionHeader from "./SectionHeader";

const About = () => {
  const { t, l } = useI18n();
  return (
    <section id="about" className="about" aria-labelledby="about-title" data-scene="about">
      <div className="container">
        <SectionHeader id="about" label={t.about.label} title={t.about.title} />
        <div className="about-grid">
          <div className="about-text">
            {t.about.paragraphs.map((p, i) => (
              <p key={p} data-reveal data-reveal-delay={String(i * 0.08)} className={i === 0 ? "about-lead" : undefined}>
                {p}
              </p>
            ))}
          </div>

          <aside className="about-side" data-reveal>
            <h3 className="mono">{t.about.educationTitle}</h3>
            <ul className="about-list">
              {education.map((e) => (
                <li key={e.school}>
                  <span className="about-list-main">
                    <span className="about-degree">{l(e.degree)}</span>
                    <span className="about-school">{e.school}</span>
                  </span>
                  <span className="mono about-years">{e.years}</span>
                </li>
              ))}
            </ul>

            <h3 className="mono">{t.about.languagesTitle}</h3>
            <ul className="about-list">
              {spokenLanguages.map((sl) => (
                <li key={sl.name.en}>
                  <span className="about-degree">{l(sl.name)}</span>
                  <span className="mono about-years">{l(sl.level)}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
