export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
};

// Seleção curada por Rafael dos projetos mais representativos do seu percurso.
export const projects: Project[] = [
  {
    slug: "vehicle-sale",
    title: "Vehicle Sale",
    description:
      "API REST para gestão de concessionária de veículos, com módulos de clientes, funcionários, veículos e vendas. Autenticação JWT com matriz de permissões por perfil (ADMIN/USER), máquina de estados para o ciclo de vida do veículo (AVAILABLE → SOLD), arquitetura em camadas com DTOs e MapStruct, e documentação via Swagger. Frontend em React em desenvolvimento.",
    tech: [
      "Java 17",
      "Spring Boot 4",
      "Spring Security",
      "JWT",
      "MapStruct",
      "React 19",
      "TypeScript",
      "Swagger/OpenAPI",
    ],
    githubUrl: "https://github.com/rafaelpb1/vehiclesale",
  },
  {
    slug: "library-api",
    title: "Library API",
    description:
      "API REST para gerenciamento de biblioteca (autores e livros), com autenticação e autorização por perfil (OPERADOR/GERENTE) via Spring Security e regras de negócio de domínio, como o bloqueio de exclusão de autores com livros vinculados. Desenvolvido durante curso de Java/Spring, consolidando arquitetura em camadas, autenticação/autorização e tratamento de erros padronizado.",
    tech: [
      "Java 21",
      "Spring Boot 4",
      "Spring Security",
      "Spring Data JPA",
      "PostgreSQL",
      "HikariCP",
      "MapStruct",
      "Swagger/OpenAPI",
    ],
    githubUrl: "https://github.com/rafaelpb1/libraryapi",
  },
  {
    slug: "sistema-de-tarefas",
    title: "Sistema de Tarefas",
    description:
      "Gerenciador de tarefas full stack, desenvolvido em equipe de 4 na faculdade. Fiquei com a autenticação JWT e o módulo de usuários no backend, a validação das rotas com Zod, a padronização do tratamento de erros, as telas de login e cadastro em React, a dockerização com Docker Compose e o deploy na Vercel.",
    tech: [
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "React",
      "Zod",
      "Docker",
    ],
    githubUrl: "https://github.com/bernardobbl/Api_Type_Tarefas",
    demoUrl: "https://apitype-omega.vercel.app",
  },
  {
    slug: "aws-sqs-lab",
    title: "AWS SQS Lab",
    description:
      "Laboratório de estudo sobre mensageria assíncrona com Amazon SQS, simulado localmente via LocalStack para praticar sem custos na conta AWS. Aplica princípios SOLID (Dependency Inversion, Single Responsibility) em um exemplo enxuto e bem documentado, com padrão Producer/Consumer. Desenvolvido como parte da preparação para a certificação AWS Cloud Practitioner (CLF-C02).",
    tech: ["Java 21", "Spring Boot 4", "Spring Cloud AWS", "AWS SDK v2", "LocalStack"],
    githubUrl: "https://github.com/rafaelpb1/awscloudsqs",
  },
  {
    slug: "apuraqui",
    title: "ApurAqui",
    description:
      "Aplicativo mobile de apoio ao eleitor brasileiro, feito em equipe de 5 para a disciplina de Desenvolvimento Mobile do UNIPÊ. Fiquei principalmente com a interface: a tela de santinhos digitais, os estados padronizados de carregamento e erro com nova tentativa, a acessibilidade das telas de login e o login por telefone com validação de números brasileiros.",
    tech: ["Flutter 3", "Dart 3", "Riverpod 3", "Firebase Auth", "Drift (SQLite)"],
    githubUrl: "https://github.com/Giyuulol/apuraqui",
  },
];
