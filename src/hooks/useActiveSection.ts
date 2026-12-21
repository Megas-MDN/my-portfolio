import { useEffect, useState } from "react";

/**
 * Returns the id (or data-scene value) of the element currently crossing the
 * vertical middle of the viewport.
 */
function useActiveSection(selector: string, attr: "id" | "data-scene" = "id"): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.getAttribute(attr) ?? "");
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll(selector).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector, attr]);

  return active;
}

export default useActiveSection;
