import "./BackToTop.css";
import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";
import { useI18n } from "../i18n/I18nContext";
import { scrollToTarget } from "../motion/smoothScroll";

const SHOW_AFTER_PX = 400;

const BackToTop = () => {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button type="button" className="back-to-top" onClick={() => scrollToTarget("top")} aria-label={t.a11y.backToTop}>
      <LuArrowUp size={22} aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
