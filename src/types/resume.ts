export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  description: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  duration: string;
  description: string;
}

export interface ResumeData {
  summary: string;
  personalDetails: PersonalDetails;
  education: Education[];
  experience: Experience[];
  skills: string[];
  certifications: string[];
}

export type TemplateType = 'modern' | 'corporate' | 'creative';

export const defaultResumeData: ResumeData = {
  summary: '',
  personalDetails: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
  },
  education: [],
  experience: [],
  skills: [],
  certifications: [],
};

export const sampleResumeData: ResumeData = {
  summary: 'Passionate frontend engineer with 5+ years of experience building performant, user-centric web applications. Skilled in React, TypeScript, and modern UI/UX practices. Proven track record of leading product redesigns that drive engagement and mentoring junior developers.',
  personalDetails: {
    fullName: 'Alexandra Chen',
    email: 'alex.chen@email.com',
    phone: '(555) 123-4567',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexchen',
  },
  education: [
    {
      id: '1',
      degree: 'M.S. Computer Science',
      institution: 'Stanford University',
      year: '2020',
      description: 'Focus on Human-Computer Interaction and Machine Learning',
    },
    {
      id: '2',
      degree: 'B.S. Software Engineering',
      institution: 'UC Berkeley',
      year: '2018',
      description: 'Graduated with honors, Dean\'s List',
    },
  ],
  experience: [
    {
      id: '1',
      jobTitle: 'Senior Frontend Engineer',
      company: 'TechCorp Inc.',
      duration: '2021 – Present',
      description: 'Led redesign of core product dashboard, improving user engagement by 40%. Mentored junior developers and established component library.',
    },
    {
      id: '2',
      jobTitle: 'Software Developer',
      company: 'StartupXYZ',
      duration: '2018 – 2021',
      description: 'Built responsive web applications using React and TypeScript. Implemented CI/CD pipelines reducing deployment time by 60%.',
    },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Figma', 'AWS', 'GraphQL', 'Tailwind CSS'],
  certifications: ['AWS Solutions Architect', 'Google UX Design Certificate'],
};
