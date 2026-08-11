export const profile = {
  name: "Beatriz Kailane", 
  role: "Desenvolvedora Full Stack",
  location: "São Paulo, SP",
  tagline:
    "Java, Spring Boot e React aplicados a sistemas que estão em produção — não só em protótipo.",
  email: "beatrizkailany3@gmail.com",
  github: "https://github.com/BeaKailane",
  linkedin: "https://www.linkedin.com/in/beatriz-kailane-3513b5248/",
  resumeUrl: "#", 
};

export const specs = [
  { label: "Papel", value: profile.role },
  { label: "Local", value: profile.location },
  { label: "Foco", value: "Java · Spring Boot · React" },
  { label: "Formação", value: "FATEC Franco da Rocha" },
];

export const stats = [
  { value: "4", label: "sistemas construídos" },
  { value: "1", label: "em produção real" },
  { value: "3", label: "formações concluídas" },
];

export const bootLines = [
  { prompt: "$ whoami", output: "beatriz — desenvolvedora full stack" },
  {
    prompt: "$ cat stack.txt",
    output: "Java · Spring Boot · React · SQL · PHP",
  },
  { prompt: "$ git log --oneline -3", output: null },
  { prompt: "", output: "a41f2c9 feat: integração Pix via AbacatePay" },
  { prompt: "", output: "9b03e11 fix: CORS no Spring Security" },
  { prompt: "", output: "7d88ab0 feat: fluxo de checkout e confirmação" },
];

export const skillGroups = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "Spring Security", "SQL", "PL/SQL"],
  },
  {
    title: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "JavaScript", "TypeScript"],
  },
  {
    title: "Outras stacks",
    items: ["C#", "PHP", "WordPress", "Power BI"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "REST APIs", "Automação de processos"],
  },
];

export const projects = [
   {
    name: "E-commerce Farmacia",
    status: "em desenvolvimento",
    description:
      "E-commerce farmacêutico full stack. Backend em Spring Boot com Spring Security, frontend em React e Vite/ Js, e integração de pagamentos via Pix com a AbacatePay — carrinho, checkout e confirmação de pedido de ponta a ponta.",
    stack: ["Java", "Spring Boot", "React", "Vite", "Tailwind"],
    href: "https://github.com/BeaKailane/e-commerce-farmacia-back-end.git", 
    href: "https://github.com/BeaKailane/e-commerce-farmacia-Front-end.git", 
  },
  {
    name: "Empréstimos",
    status: "Concluido",
    description:
      "Plugin WordPress para gestão de empréstimo e reserva de equipamentos, usado em ambiente real. Notificações automáticas via WhatsApp e painel administrativo próprio para controle de reservas e devoluções.",
    stack: ["PHP", "WordPress", "JavaScript", "MySQL"],
    href: "https://github.com/BeaKaylanee",
  },
  {
    name: "Gestão de Patrimônio TI",
    status: "em desenvolvimento",
    description:
      "Sistema de controle de ativos de TI em React e TypeScript: termos de responsabilidade, seleção de equipamentos com busca em tempo real e persistência estruturada dos dados.",
    stack: ["React", "TypeScript", "Tailwind"],
    href: "https://github.com/BeaKailane/Sistema-de-ativos.git",
  },
  {
    name: "Sistema de Biblioteca",
    status: "concluído",
    description:
      "Sistema de gerenciamento de biblioteca com cadastro de acervo, controle de empréstimos e devoluções.",
    stack: ["Java", "Spring Boot"],
    href: "om:BeaKaylanee/projeto_final_bloco_01.git",
  },
];

export const timeline = [
  {
    period: "Formação",
    title: "Gestão da Tecnologia da Informação",
    place: "FATEC Franco da Rocha",
    description: "Base em infraestrutura, dados e gestão de projetos de TI.",
  },
  {
    period: "Bootcamp",
    title: "Full Stack Java",
    place: "Generation Brasil",
    description:
      "Java, Spring Boot, React e boas práticas de desenvolvimento full stack.",
  },
  {
    period: "Mentoria",
    title: "Mentoria em Inteligência Artificial",
    place: "WoMakersCode + Microsoft",
    description: "Aplicação prática de IA em projetos e fluxos de trabalho.",
  },
  {
    period: "Atual",
    title: "Auxiliar de TI",
    place: "",
    description:
      "Suporte e infraestrutura de TI, gerenciamento de equipamentos, ITIL, ",
  },
];
