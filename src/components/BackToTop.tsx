import "./BackToTop.css";
import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const SHOW_AFTER_PX = 400;

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    // Smoothness is controlled by CSS `scroll-behavior` (disabled for reduced motion)
    window.scrollTo({ top: 0 });
    // Move keyboard focus back to the top so the next Tab starts from the header
    document.getElementById("top")?.focus({ preventScroll: true });
  };

  if (!visible) return null;

  return (
    <button type="button" className="back-to-top" onClick={handleClick} aria-label="Back to top">
      <FaArrowUp size={22} aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
