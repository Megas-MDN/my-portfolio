import "./ProjectCard.css";
import Project from "./Project";
import { usePortfolio } from "../context/PortfolioContext";

const ProjectCard = () => {
  const { projectsData, projectsLoading } = usePortfolio();

  return (
    <div className="work-container">
      <h1 className="project-heading">Projects</h1>
      {projectsLoading && <div className="loading"></div>}
      <div className="project-container">
        {projectsData.map((el, i) => (
          <Project {...el} key={el._id + i + el.title} />
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
