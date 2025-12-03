export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  link?: string;
  github?: string;
}

export interface ProjectsData {
  projects: Project[];
  categories: string[];
  projectsPerPage: number;
}

