export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Backend Java",
    items: [
      "Java 17/21",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "API REST",
      "SOAP",
      "JWT / OAuth2",
      "Maven",
      "JUnit / Mockito",
    ],
  },
  {
    category: "Dados",
    items: ["Oracle Database", "PL/SQL", "PostgreSQL", "MySQL", "Prisma"],
  },
  {
    category: "JavaScript & Frontend",
    items: ["TypeScript", "JavaScript", "Node.js", "Express", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Ferramentas & Cloud",
    items: [
      "Git / GitHub",
      "Docker",
      "Swagger / OpenAPI",
      "Postman",
      "DBeaver",
      "Cypress",
      "AWS (Lambda, S3 em projetos de prática)",
    ],
  },
  {
    category: "IA no desenvolvimento",
    items: ["Claude Code", "OpenAI Codex", "Cursor", "Context engineering (CLAUDE.md, skills)"],
  },
  {
    category: "Soft Skills",
    items: [
      "Gerenciamento de tempo",
      "Comunicação",
      "Trabalho em equipe",
      "Adaptabilidade",
      "Resolução de problemas",
    ],
  },
];
