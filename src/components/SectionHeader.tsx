import "./SectionHeader.css";
import type { ReactNode } from "react";
import { sectionNumber, type SectionId } from "../sections";

interface SectionHeaderProps {
  id: SectionId;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
}

/** "02 · EXPERIENCE" in the margin column, big serif title beside it */
const SectionHeader = ({ id, label, title, intro }: SectionHeaderProps) => (
  <header className="section-header">
    <div className="section-header-label" aria-hidden="true">
      <span className="section-header-cross" />
      <span className="mono section-header-num">{sectionNumber(id)}</span>
      <span className="mono">{label}</span>
    </div>
    <div className="section-header-main">
      <h2 id={`${id}-title`} data-reveal>
        {title}
      </h2>
      {intro && (
        <p className="section-header-intro" data-reveal data-reveal-delay="0.1">
          {intro}
        </p>
      )}
    </div>
  </header>
);

export default SectionHeader;
