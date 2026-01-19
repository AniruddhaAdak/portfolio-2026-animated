
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  details: string[];
}

export interface Skill {
  name: string;
  percentage: number;
  color: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
  iconType: 'work' | 'edu' | 'award';
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
