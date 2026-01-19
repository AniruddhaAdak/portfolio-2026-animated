
import React from 'react';
import { Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { Project, Skill, TimelineItem } from './types';

export const SKILLS: Skill[] = [
  { name: 'Next.js', percentage: 95, color: 'from-blue-600 to-cyan-400' },
  { name: 'React', percentage: 90, color: 'from-purple-600 to-pink-400' },
  { name: 'TypeScript', percentage: 85, color: 'from-indigo-600 to-blue-400' },
  { name: 'Python', percentage: 90, color: 'from-green-600 to-emerald-400' },
  { name: 'AI/ML', percentage: 85, color: 'from-orange-600 to-yellow-400' },
];

export const PROJECTS: Project[] = [
  {
    id: 'foliomotion',
    title: 'FolioMotion',
    description: 'A next-gen portfolio builder with high-fidelity animations and intuitive UI/UX.',
    tags: ['Next.js', 'Framer Motion', 'Tailwind'],
    imageUrl: 'https://picsum.photos/seed/folio/800/500',
    githubUrl: '#',
    liveUrl: '#',
    details: [
      'Implemented complex parallax scrolling systems.',
      'Optimized performance for 60FPS animations.',
      'User-centric dashboard for content management.'
    ]
  },
  {
    id: 'contentcraft',
    title: 'ContentCraft AI',
    description: 'AI-powered content generation suite for marketers and content creators.',
    tags: ['React', 'Gemini API', 'Node.js'],
    imageUrl: 'https://picsum.photos/seed/content/800/500',
    githubUrl: '#',
    liveUrl: '#',
    details: [
      'Seamless multi-modal integration with Gemini.',
      'Customized tone and style adjustment algorithms.',
      'Real-time SEO scoring and content optimization.'
    ]
  },
  {
    id: 'marketpulse',
    title: 'MarketPulse AI',
    description: 'Real-time financial sentiment analyzer for stock and crypto markets.',
    tags: ['Python', 'FastAPI', 'PyTorch'],
    imageUrl: 'https://picsum.photos/seed/market/800/500',
    githubUrl: '#',
    liveUrl: '#',
    details: [
      'Processed 10k+ social signals per minute.',
      'Advanced LSTM models for price prediction.',
      'Interactive D3.js data visualizations.'
    ]
  },
  {
    id: 'supplyguard',
    title: 'SupplyGuard AI',
    description: 'Supply chain risk prediction platform using historical and live logistics data.',
    tags: ['Next.js', 'PostgreSQL', 'TensorFlow'],
    imageUrl: 'https://picsum.photos/seed/supply/800/500',
    githubUrl: '#',
    liveUrl: '#',
    details: [
      'Predictive maintenance for transport fleets.',
      'Route optimization based on weather and geo-risk.',
      'Enterprise-grade RBAC and security.'
    ]
  },
  {
    id: 'skillsphere',
    title: 'SkillSphere',
    description: 'LMS with personalized AI tutoring and adaptive learning paths.',
    tags: ['React Native', 'Firebase', 'OpenAI'],
    imageUrl: 'https://picsum.photos/seed/skill/800/500',
    githubUrl: '#',
    liveUrl: '#',
    details: [
      'Gamified learning experience with rewards.',
      'Knowledge graph-based progress tracking.',
      'Instant voice-to-voice AI assistance.'
    ]
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2024',
    title: 'Open Source Contributor',
    company: 'Hacktoberfest 2024',
    description: 'Contributed to major open-source repositories in the AI and React ecosystems.',
    iconType: 'award'
  },
  {
    year: '2023 - Present',
    title: 'Full Stack AI Developer',
    company: 'Innovation Labs',
    description: 'Leading the development of AI-driven SaaS platforms using Next.js and Gemini.',
    iconType: 'work'
  },
  {
    year: '2019 - 2023',
    title: 'B.Tech in Computer Science',
    company: 'MAKAUT (Maulana Abul Kalam Azad University of Technology)',
    description: 'Specialized in Artificial Intelligence and Machine Learning. Graduated with honors.',
    iconType: 'edu'
  },
  {
    year: '2022',
    title: 'Frontend Intern',
    company: 'TechFlow Solutions',
    description: 'Developed responsive UI components and state management architectures.',
    iconType: 'work'
  }
];
