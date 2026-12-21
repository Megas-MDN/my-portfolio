import "./NavBar.css";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { sections } from "../sections";
import useActiveSection from "../hooks/useActiveSection";

const sectionIds = sections.map((s) => s.id);

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={scrolled ? "header header-bg" : "header"}>
      <a href="#home" className="brand" onClick={closeMenu}>
        Welcome to my Portfolio
      </a>
      <nav aria-label="Main">
        <ul id="nav-menu" className={menuOpen ? "nav-menu active" : "nav-menu"}>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={closeMenu}
                className={active === id ? "current" : undefined}
                aria-current={active === id ? "true" : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        className="hamburger"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
      >
        {menuOpen ? <FaTimes size={30} aria-hidden="true" /> : <FaBars size={30} aria-hidden="true" />}
      </button>
    </header>
  );
};

export default NavBar;
