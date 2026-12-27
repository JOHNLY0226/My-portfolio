export interface SkillCard {
  id: string;
  number: string;
  title: string;
  skills: string[];
  style: 'frontend' | 'backend' | 'database' | 'devops';
}

export const skillCards: SkillCard[] = [
  {
    id: '01',
    number: '01',
    title: 'Frontend & UI/UX',
    skills: ['React.js', 'React Native', 'Tailwind CSS', 'HTML5'],
    style: 'frontend'
  },
  {
    id: '02',
    number: '02',
    title: 'Backend',
    skills: ['C', 'C#', '.NET', 'ASP.NET Core', 'Node.js', 'Express.js', 'NestJS', 'TypeScript', 'PHP (Laravel)'],
    style: 'backend'
  },
  {
    id: '03',
    number: '03',
    title: 'Databases',
    skills: ['SQL Server', 'PostgreSQL'],
    style: 'database'
  },
  {
    id: '04',
    number: '04',
    title: 'DevOps & Cloud',
    skills: ['Docker', 'AWS', 'Google Cloud', 'Vercel', 'Netlify'],
    style: 'devops'
  }
];

export const preferredProjectTypes = 'Full-stack web and desktop applications';
