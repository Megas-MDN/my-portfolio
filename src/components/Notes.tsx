import "./Notes.css";
import type { ReactNode } from "react";

/** Hand-drawn wavy underline, in red pen */
export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={`squiggle ${className}`} viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M2 7 C 18 2, 30 11, 46 6 S 76 2, 92 7 S 122 11, 138 6 S 168 2, 184 7 S 196 9, 198 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn arrow */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`hand-arrow ${className}`} viewBox="0 0 60 40" aria-hidden="true">
      <path d="M4 6 C 18 4, 40 10, 50 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M41 27 L 51 32 L 53 21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Technical dimension line: |←—— label ——→| */
export function Dimension({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`dimension mono ${className}`} aria-hidden="true">
      <span className="dimension-line" />
      <span className="dimension-label">{children}</span>
      <span className="dimension-line" />
    </span>
  );
}
