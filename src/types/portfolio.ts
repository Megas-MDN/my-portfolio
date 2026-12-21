export interface Project {
  _id: string;
  title: string;
  imgsrc: string;
  text: string;
  view: string;
  source: string;
}

export interface OngoingProject {
  id: string | number;
  title: string;
  tech: string;
  tasks: string[];
  source: string;
}

export interface ProjectsResponse {
  message?: string;
  projects: Project[];
}

export interface OngoingResponse {
  results: OngoingProject[];
}
