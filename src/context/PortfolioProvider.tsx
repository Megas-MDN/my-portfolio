import { useMemo, type ReactNode } from "react";
import useFetchPortfolio from "../hooks/useFetchPortfolio";
import PortfolioContext, { type PortfolioContextValue } from "./PortfolioContext";
import { urlProjects, urlOnGoing } from "../services/endpoints";
import type { OngoingResponse, ProjectsResponse } from "../types/portfolio";

function PortfolioProvider({ children }: { children: ReactNode }) {
  const projects = useFetchPortfolio<ProjectsResponse>(urlProjects);
  const ongoing = useFetchPortfolio<OngoingResponse>(urlOnGoing);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      projectsData: projects.data?.projects ?? [],
      onGoingData: ongoing.data?.results ?? [],
      errors: [projects.error, ongoing.error],
      projectsLoading: projects.loading,
      ongoingLoading: ongoing.loading,
    }),
    [projects, ongoing],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export default PortfolioProvider;
