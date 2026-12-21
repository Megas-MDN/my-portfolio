import "./Header.css";
import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { useI18n } from "../i18n/I18nContext";
import { languages } from "../i18n/types";
import { menuSections } from "../sections";

const Header = ({ active }: { active: string }) => {
  const { t, lang, setLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="site-header-inner container">
        <a href="#home" className="brand mono" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            M
          </span>
          Megas · Dev
        </a>

        <nav aria-label={t.a11y.mainNav} className="site-nav">
          <ul id="site-menu">
            {menuSections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={close}
                  className={active === id ? "is-current" : undefined}
                  aria-current={active === id ? "true" : undefined}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lang-switch mono" role="group" aria-label={t.a11y.language}>
          {languages.map((code) => (
            <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
              {code}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          {menuOpen ? <LuX size={26} aria-hidden="true" /> : <LuMenu size={26} aria-hidden="true" />}
        </button>
      </div>
      <div className="ruler" aria-hidden="true" />
    </header>
  );
};

export default Header;
