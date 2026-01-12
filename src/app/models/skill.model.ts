export interface Skill {
  name: string;
  icon: string;
  category: 'backend' | 'frontend' | 'database' | 'tools';
  url?: string;
}