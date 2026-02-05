
export interface Skill {
  id: string;
  name: string;
  icon: string;
  progress: number;
  category: 'robotics' | 'ai' | 'embedded' | 'tools';
  description: string;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  keyMetric: string;
  image: string;
  tags: string[];
  status: 'COMPLETED' | 'PROTOTYPE' | 'DEPLOYED';
  projId: string;
}

export interface Experience {
  id: string;
  branch: string;
  period: string;
  role: string;
  company: string;
  description: string;
  tech: string[];
  icon: string;
}

export interface CourseModule {
  id: string;
  name: string;
  year: number;
  concepts: string[];
  practical: string;
  skills: string[];
}
