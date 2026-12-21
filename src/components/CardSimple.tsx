import "./CardSimple.css";
import Card from "./Card";
import { usePortfolio } from "../context/PortfolioContext";

const CardSimple = () => {
  const { onGoingData, ongoingLoading } = usePortfolio();

  return (
    <div className="card-simple">
      {ongoingLoading && <div className="loading"></div>}
      <div className="card-container">
        {[...onGoingData].reverse().map((card, i) => (
          <Card key={`${card.id}${card.title}${i}`} {...card} />
        ))}
      </div>
    </div>
  );
};

export default CardSimple;
