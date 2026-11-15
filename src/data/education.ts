export interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  grade: string;
  current: boolean;
  description?: string;
}

export type EducationItem = Education;

export const education: Education[] = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Techno India University',
    location: 'Kolkata, West Bengal',
    startYear: '2023',
    endYear: '2027',
    grade: 'CGPA 7.59 / 10',
    current: true,
    description:
      'Final-year Computer Science and Engineering undergraduate with coursework in data structures, algorithms, operating systems, database systems, and machine learning. Current CGPA: 7.59 / 10 across 6 completed semesters.',
  },
  {
    id: 2,
    degree: 'Higher Secondary Education (Science - AISSCE)',
    institution: 'Arambagh Vivekananda Academy',
    location: 'Arambagh, West Bengal',
    startYear: '2021',
    endYear: '2023',
    grade: '71.6%',
    current: false,
    description:
      'Completed Higher Secondary education in Science with a 71.6% board score, focusing on mathematics, physics, and chemistry.',
  },
  {
    id: 3,
    degree: 'Secondary Education (AISSE)',
    institution: 'Arambagh Vivekananda Academy',
    location: 'Arambagh, West Bengal',
    startYear: '2010',
    endYear: '2021',
    grade: '95.4%',
    current: false,
    description:
      'Completed Secondary education with a 95.4% board score, earning high marks across mathematics and general sciences.',
  },
];

export function getEducationById(id: number): Education | undefined {
  if (typeof id !== 'number' || isNaN(id) || id <= 0) return undefined;
  return education.find((item) => item.id === id);
}

export function getCurrentEducation(): Education | undefined {
  return education.find((item) => item.current === true);
}

export function getSortedEducation(direction: 'asc' | 'desc' = 'desc'): Education[] {
  return [...education].sort((a, b) => {
    const yearA = parseInt(a.startYear, 10) || 0;
    const yearB = parseInt(b.startYear, 10) || 0;
    return direction === 'asc' ? yearA - yearB : yearB - yearA;
  });
}
