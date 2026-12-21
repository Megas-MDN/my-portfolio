import { createContext, useContext } from "react";
import type { OngoingProject, Project } from "../types/portfolio";

export interface PortfolioContextValue {
  projectsData: Project[];
  onGoingData: OngoingProject[];
  errors: (Error | null)[];
  projectsLoading: boolean;
  ongoingLoading: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  }
  return context;
}

export default PortfolioContext;
