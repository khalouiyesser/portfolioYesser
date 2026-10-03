import type { L } from './i18n'
export interface Project { slug: string; name: string; category: L; description: L; tech: string[]; highlights: L[]; github?: string; demo?: string }
export interface Technology { name: string; category: string; slug: string }
export interface Experience { role: L; company: string; period: string; kind: 'pfe' | 'internship' | 'freelance' | 'job'; description: L; tech: string[] }
export interface Education { school: string; degree: L; period: string }
