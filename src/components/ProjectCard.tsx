import "./ProjectCard.css";
import Project from "./Project";
import { projects } from "../data/projects";

const ProjectCard = () => {
  return (
    <div className="work-container">
      <h1 className="project-heading">Projects</h1>
      <div className="project-container">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
