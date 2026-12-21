import "./Section.css";
import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const Section = ({ id, title, subtitle, children }: SectionProps) => {
  const headingId = `${id}-title`;
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <header className="section-header">
        <h2 id={headingId}>{title}</h2>
        <span className="section-bar" aria-hidden="true"></span>
        {subtitle && <p>{subtitle}</p>}
      </header>
      {children}
    </section>
  );
};

export default Section;
