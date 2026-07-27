export type SkillGroup = {
  category: string;
  skills: string[];
  icon: "frontend" | "backend" | "database" | "cloud" | "ai";
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    icon: "frontend",
    skills: ["Next.js", "React", "Angular", "TypeScript", "Tailwind"],
  },
  {
    category: "Backend",
    icon: "backend",
    skills: ["NestJS", "Node.js", "REST API", "WebSocket"],
  },
  {
    category: "Database",
    icon: "database",
    skills: ["PostgreSQL", "Prisma", "SQL"],
  },
  {
    category: "Cloud",
    icon: "cloud",
    skills: ["Docker", "AWS", "CI/CD"],
  },
  {
    category: "AI",
    icon: "ai",
    skills: ["LLM Integration", "RAG", "AI Automation"],
  },
];
