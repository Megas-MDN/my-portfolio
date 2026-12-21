import { FaGithub } from "react-icons/fa";
import type { OngoingProject } from "../types/portfolio";

type CardProps = Pick<OngoingProject, "title" | "tech" | "tasks" | "source">;

const Card = ({ title, tech, tasks, source }: CardProps) => {
  return (
    <div className="card">
      <h4>{title}</h4>
      <span className="bar"></span>
      <p className="btc">{tech}</p>
      {tasks.map((el, index) => (
        <p key={el + index}>{el}</p>
      ))}
      <a href={source} className="btn" rel="noreferrer" target="_blank">
        Source <FaGithub size={20} />
      </a>
    </div>
  );
};

export default Card;
