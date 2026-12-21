import { FaGithub } from "react-icons/fa";
import type { Project as ProjectData } from "../types/portfolio";

type ProjectProps = Pick<ProjectData, "title" | "imgsrc" | "text" | "view" | "source">;

const Project = ({ title, imgsrc, text, view, source }: ProjectProps) => {
  return (
    <div className="project-card">
      <img src={imgsrc} alt={title} />
      <h3 className="project-title">{title}</h3>
      <div className="pro-details">
        <p>{text}</p>
        <div className="pro-btns">
          <a className="btn" href={view} rel="noreferrer" target="_blank">
            view<span className="sr-only"> {title}</span>
          </a>
          <a className="btn" href={source} rel="noreferrer" target="_blank" aria-label={`Source code of ${title}`}>
            <FaGithub size={25} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Project;
