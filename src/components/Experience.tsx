import "./Experience.css";
import { experience } from "../data/experience";
import { formatCoords, places } from "../data/places";
import { useI18n } from "../i18n/I18nContext";
import type { Lang } from "../i18n/types";
import SectionHeader from "./SectionHeader";

function formatMonth(ym: string, lang: Lang) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

const Experience = () => {
  const { t, l, lang } = useI18n();
  const total = String(experience.length).padStart(2, "0");
  const latest = experience[experience.length - 1].id;

  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="container">
        <div data-scene="experience">
          <SectionHeader id="experience" label={t.experience.label} title={t.experience.title} intro={t.experience.intro} />
        </div>

        <ol className="exp-steps">
          {experience.map((job, i) => (
            <li key={job.id} className="exp-step" data-scene={`exp-${job.id}`}>
              <article className="exp-card" aria-labelledby={`exp-${job.id}-title`} data-reveal>
                <header className="exp-card-head">
                  <span className="mono exp-count">
                    {String(i + 1).padStart(2, "0")} / {total}
                  </span>
                  <span className="mono exp-period">
                    <time dateTime={job.start}>{formatMonth(job.start, lang)}</time>
                    {" — "}
                    <time dateTime={job.end}>{formatMonth(job.end, lang)}</time>
                  </span>
                </header>

                <h3 id={`exp-${job.id}-title`} className="exp-company">
                  {job.company}
                  {job.id === latest && (
                    <span className="hand exp-latest" aria-hidden="true">
                      ← {t.experience.latest}
                    </span>
                  )}
                </h3>
                <p className="exp-role">{l(job.role)}</p>
                <p className="mono exp-location">
                  {l(job.location)}
                  <span className="exp-coords" aria-hidden="true">
                    {formatCoords(places[job.place].coords)}
                  </span>
                </p>

                {job.context && <p className="exp-context">{l(job.context)}</p>}

                <ul className="exp-highlights">
                  {l(job.highlights).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="exp-stack">
                  <span className="mono exp-stack-label">{t.experience.stack}</span>
                  <ul>
                    {job.stack.map((s) => (
                      <li key={s} className="mono">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
