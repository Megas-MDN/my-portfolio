import "./SideRail.css";
import { useI18n } from "../i18n/I18nContext";
import { sections, sectionNumber } from "../sections";

/** The notebook margin: one tick per section, a red dot on the current one */
const SideRail = ({ active }: { active: string }) => {
  const { t } = useI18n();
  return (
    <nav className="side-rail" aria-label={t.a11y.sectionsNav}>
      <ol>
        {sections.map(({ id }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "is-current" : undefined} aria-current={active === id ? "true" : undefined}>
              <span className="side-rail-dot" aria-hidden="true" />
              <span className="side-rail-label mono">
                {sectionNumber(id)} {t.nav[id]}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default SideRail;
