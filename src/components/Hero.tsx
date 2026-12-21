import "./Hero.css";
import { LuArrowDown, LuDownload } from "react-icons/lu";
import photo from "../assets/my-image.png";
import { contact } from "../data/profile";
import { formatCoords, HOME, places } from "../data/places";
import { useI18n } from "../i18n/I18nContext";
import { Arrow, Squiggle } from "./Notes";

const Hero = () => {
  const { t } = useI18n();
  return (
    <section id="home" className="hero" aria-labelledby="home-title" data-scene="home">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="mono hero-eyebrow" data-reveal>
            <span className="hero-eyebrow-rule" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>

          <div className="hero-title-wrap">
            <p className="hand hero-note" aria-hidden="true">
              {t.hero.note}
              <Arrow className="hero-note-arrow" />
            </p>
            <h1 id="home-title" className="hero-title" data-reveal>
              Full Stack <span className="hero-title-mark">Developer</span>
            </h1>
            <Squiggle className="hero-squiggle" />
          </div>

          <p className="hero-lede" data-reveal data-reveal-delay="0.1">
            {t.hero.lede}
          </p>

          <div className="hero-actions" data-reveal data-reveal-delay="0.2">
            <a href="#experience" className="btn">
              {t.hero.primary} <LuArrowDown aria-hidden="true" />
            </a>
            <a href={contact.cv} className="btn btn--ghost" download>
              {t.hero.secondary} <LuDownload aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="polaroid" data-reveal data-reveal-delay="0.3">
          <span className="tape" aria-hidden="true" />
          <img src={photo} alt={t.hero.photoAlt} width={500} height={500} />
          <figcaption className="hand">{t.hero.photoCaption}</figcaption>
        </figure>
      </div>

      <dl className="container hero-facts" data-reveal data-reveal-delay="0.35">
        {t.hero.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="mono">{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
        <div className="hero-facts-coords" aria-hidden="true">
          <dt className="mono">GPS</dt>
          <dd className="mono">{formatCoords(places[HOME].coords)}</dd>
        </div>
      </dl>
    </section>
  );
};

export default Hero;
