export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  liveDemo?: string;
  github?: string;
  isPrivate: boolean;
  image?: string;
  featured: boolean;
}