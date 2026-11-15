export interface Skill {
  id: number;
  name: string;
  category: string;
}

export const skills: Skill[] = [
  { id: 1, name: 'Python', category: 'Languages' },
  { id: 2, name: 'TypeScript', category: 'Languages' },
  { id: 3, name: 'JavaScript', category: 'Languages' },
  { id: 4, name: 'C#', category: 'Languages' },
  { id: 5, name: 'C++', category: 'Languages' },
  { id: 6, name: 'SQL', category: 'Languages' },

  { id: 7, name: 'PyTorch', category: 'AI & ML' },
  { id: 8, name: 'LangGraph', category: 'AI & ML' },
  { id: 9, name: 'Ollama', category: 'AI & ML' },
  { id: 10, name: 'ONNX Runtime', category: 'AI & ML' },
  { id: 11, name: 'Sarvam AI', category: 'AI & ML' },
  { id: 12, name: 'Scikit-learn', category: 'AI & ML' },
  { id: 13, name: 'OpenCV', category: 'AI & ML' },
  { id: 14, name: 'Hugging Face', category: 'AI & ML' },
  { id: 15, name: 'Agentic AI', category: 'AI & ML' },
  { id: 16, name: 'RAG', category: 'AI & ML' },

  { id: 17, name: 'FastAPI', category: 'Backend & DB' },
  { id: 18, name: 'ASP.NET Core', category: 'Backend & DB' },
  { id: 19, name: 'Entity Framework Core', category: 'Backend & DB' },
  { id: 20, name: 'Node.js', category: 'Backend & DB' },
  { id: 21, name: 'Express', category: 'Backend & DB' },
  { id: 22, name: 'PostgreSQL', category: 'Backend & DB' },
  { id: 23, name: 'pgvector', category: 'Backend & DB' },
  { id: 24, name: 'MS SQL Server', category: 'Backend & DB' },
  { id: 25, name: 'SQLite', category: 'Backend & DB' },
  { id: 26, name: 'Supabase', category: 'Backend & DB' },
  { id: 27, name: 'Redis', category: 'Backend & DB' },
  { id: 28, name: 'REST APIs', category: 'Backend & DB' },

  { id: 29, name: 'React', category: 'Full-Stack UI' },
  { id: 30, name: 'Next.js', category: 'Full-Stack UI' },
  { id: 31, name: 'Electron', category: 'Full-Stack UI' },
  { id: 32, name: 'Vue.js', category: 'Full-Stack UI' },
  { id: 33, name: 'Three.js', category: 'Full-Stack UI' },
  { id: 34, name: 'WebGL', category: 'Full-Stack UI' },
  { id: 35, name: 'Vite', category: 'Full-Stack UI' },
  { id: 36, name: 'Tailwind CSS', category: 'Full-Stack UI' },
  { id: 37, name: 'Framer Motion', category: 'Full-Stack UI' },

  { id: 38, name: 'Microsoft Azure', category: 'Cloud & DevOps' },
  { id: 39, name: 'Docker', category: 'Cloud & DevOps' },
  { id: 40, name: 'Git', category: 'Cloud & DevOps' },
  { id: 41, name: 'GitHub Actions', category: 'Cloud & DevOps' },
  { id: 42, name: 'Pytest', category: 'Cloud & DevOps' },
  { id: 43, name: 'Vitest', category: 'Cloud & DevOps' },
  { id: 44, name: 'xUnit', category: 'Cloud & DevOps' },
  { id: 45, name: 'Linux', category: 'Cloud & DevOps' },
];

export function getGroupedSkills(): Record<string, Skill[]> {
  return skills.reduce<Record<string, Skill[]>>((acc, sk) => {
    if (!sk || !sk.category) return acc;
    if (!acc[sk.category]) acc[sk.category] = [];
    acc[sk.category].push(sk);
    return acc;
  }, {});
}

export function getSkillByName(name: string): Skill | undefined {
  if (!name || typeof name !== 'string' || !name.trim()) return undefined;
  const normalized = name.trim().toLowerCase();
  return skills.find((skill) => skill.name.toLowerCase() === normalized);
}

export function getSkillsByCategory(category: string): Skill[] {
  if (!category || typeof category !== 'string' || !category.trim()) return [];
  const normalized = category.trim().toLowerCase();
  return skills.filter((skill) => skill.category.toLowerCase() === normalized);
}

export function searchSkills(query: string): Skill[] {
  if (!query || typeof query !== 'string' || !query.trim()) return [];
  const normalized = query.trim().toLowerCase();
  return skills.filter(
    (skill) =>
      skill.name.toLowerCase().includes(normalized) ||
      skill.category.toLowerCase().includes(normalized)
  );
}
