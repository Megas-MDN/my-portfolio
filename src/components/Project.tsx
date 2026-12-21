import { FaGithub } from "react-icons/fa";
import type { Project as ProjectData } from "../types/portfolio";

type ProjectProps = Pick<ProjectData, "title" | "imgsrc" | "text" | "view" | "source">;

const Project = ({ title, imgsrc, text, view, source }: ProjectProps) => {
  return (
    <div className="project-card">
      <img src={imgsrc} alt={title} />
      <h2 className="project-title">{title}</h2>
      <div className="pro-details">
        <p>{text}</p>
        <div className="pro-btns">
          <a className="btn" href={view} rel="noreferrer" target="_blank">
            view
          </a>
          <a className="btn" href={source} rel="noreferrer" target="_blank" aria-label="Source code">
            <FaGithub size={25} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Project;
