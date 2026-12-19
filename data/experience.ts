export type ExperienceItem = {
  type: "work" | "workshop";
  title: string;
  organization: string;
  location?: string;
  period: string;
  current?: boolean;
  description?: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    type: "work",
    title: "Estagiário de desenvolvimento de software",
    organization: "Unimed João Pessoa",
    location: "João Pessoa, PB",
    period: "Desde dez/2025",
    current: true,
    description:
      "Desenvolvimento backend de sistemas internos da operadora, com Java e Spring Boot.",
    highlights: [
      "Totem de visitantes e acompanhantes (em produção): integrei o registro de fotos dos visitantes à base de dados, em conformidade com a LGPD",
      "Totem do pronto atendimento (em implantação): integrei a consulta aos médicos de plantão e a geração e autorização de guias TISS via web service SOAP",
      "Participação na equipe que conectou os totens ao sistema hospitalar, à liberação na catraca e à impressão de etiquetas",
      "Levantamento e documentação de requisitos, com apoio na análise de regras de negócio",
      "Consultas em Oracle com PL/SQL para apoiar o desenvolvimento e investigar problemas",
      "Apoio em integrações entre sistemas legados e novos",
    ],
  },
  {
    type: "workshop",
    title: "Workshop de Qualidade de Software (QA)",
    organization: "UNIPÊ, Centro Universitário de João Pessoa",
    period: "Março/2025",
    highlights: [
      "Elaboração e execução de casos de teste manuais",
      "Desenvolvimento de testes automatizados com Cypress",
      "Documentação completa de testes para um sistema front-end",
    ],
  },
];
