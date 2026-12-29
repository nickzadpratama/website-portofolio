import type { SkillGroup } from "@/types";

export const skillGroups: readonly SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Python" },
      { name: "Java" },
      { name: "SQL" },
    ],
  },
  {
    category: "Front End & Mobile",
    skills: [
      { name: "Next.js" },
      { name: "React" },
      { name: "React Native" },
      { name: "Expo" },
      { name: "Apollo Client" },
      { name: "Tailwind CSS" },
      { name: "HTML" },
      { name: "CSS" },
    ],
  },
  {
    category: "Back End & APIs",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "GraphQL" },
      { name: "REST API" },
      { name: "Multer" },
      { name: "MVC Architecture" },
      { name: "Object-Oriented Programming (OOP)" },
    ],
  },
  {
    category: "Databases & ORM",
    skills: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Sequelize" },
    ],
  },
  {
    category: "Data & Automation",
    skills: [
      { name: "Data Analysis" },
      { name: "Reporting Automation" },
      { name: "Microsoft Excel (Macros)" },
      { name: "Power BI" },
      { name: "AppSheet" },
      { name: "Google Workspace" },
    ],
  },
  {
    category: "AI, Testing & DevOps",
    skills: [
      { name: "Gemini AI Agent Integration" },
      { name: "LLM Evaluation & Benchmarking" },
      { name: "Pytest" },
      { name: "Docker" },
      { name: "Git" },
      { name: "OAuth 2.0 (Google/Facebook)" },
    ],
  },
  {
    category: "Spoken Languages",
    skills: [
      { name: "Indonesian" },
      { name: "English (Upper Intermediate)" },
    ],
  },
];
