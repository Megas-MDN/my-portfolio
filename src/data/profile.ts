import type { Localized } from "../i18n/types";

export const contact = {
  email: "mdn.melqui@gmail.com",
  phone: "+55 22 99979-2190",
  whatsapp: "https://wa.me/5522999792190",
  github: "https://github.com/Megas-MDN",
  linkedin: "https://www.linkedin.com/in/melquisedeque-megas-do-nascimento/",
  instagram: "https://www.instagram.com/megasdev/",
  cv: `${import.meta.env.BASE_URL}cv/Melquisedeque-Nascimento-CV.pdf`,
};

export interface Metric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: Localized;
  /** Where the number comes from */
  source: Localized;
}

export const metrics: Metric[] = [
  {
    value: 6,
    suffix: "+",
    label: { en: "years building products end to end", pt: "anos construindo produtos de ponta a ponta" },
    source: { en: "2020 → today", pt: "2020 → hoje" },
  },
  {
    value: 500,
    prefix: "~",
    label: { en: "documents a day through my AI pipeline", pt: "documentos por dia no meu pipeline de IA" },
    source: { en: "Bashi AI", pt: "Bashi AI" },
  },
  {
    value: 345,
    suffix: "+",
    label: { en: "merged pull requests", pt: "pull requests mergeados" },
    source: { en: "Bashi AI · 5 months", pt: "Bashi AI · 5 meses" },
  },
  {
    value: 660,
    suffix: "+",
    label: { en: "code reviews", pt: "code reviews" },
    source: { en: "Bashi AI · 5 months", pt: "Bashi AI · 5 meses" },
  },
];

export interface SkillGroup {
  name: Localized;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    name: { en: "AI & LLM", pt: "IA e LLM" },
    items: ["OpenAI & Anthropic APIs", "RAG (embeddings, vector search)", "LLM provider fallback", "Document processing"],
  },
  { name: { en: "Languages", pt: "Linguagens" }, items: ["Python", "TypeScript", "JavaScript", "Go"] },
  {
    name: { en: "Backend & APIs", pt: "Backend e APIs" },
    items: ["Node.js", "NestJS", "Django", "FastAPI", "REST", "GraphQL", "Microservices", "Third-party integrations"],
  },
  {
    name: { en: "Data & modeling", pt: "Dados e modelagem" },
    items: ["Schema design", "PostgreSQL", "MongoDB", "Redis", "ETL pipelines"],
  },
  { name: { en: "Frontend & mobile", pt: "Frontend e mobile" }, items: ["React", "Next.js", "Vue.js", "React Native"] },
  {
    name: { en: "Cloud & DevOps", pt: "Cloud e DevOps" },
    items: ["AWS (EC2, ECS, S3, RDS)", "Docker", "CI/CD (GitHub Actions)", "GCP", "Azure"],
  },
  {
    name: { en: "Practices", pt: "Práticas" },
    items: ["End-to-end ownership", "Clean Architecture", "DDD", "Automated testing", "Code review"],
  },
  { name: { en: "Familiar with", pt: "Familiaridade" }, items: ["Kubernetes", "Kafka"] },
];

export interface Education {
  school: string;
  degree: Localized;
  years: string;
}

export const education: Education[] = [
  {
    school: "Instituto Militar de Engenharia (IME)",
    degree: { en: "M.Sc. in Electrical Engineering", pt: "Mestrado em Engenharia Elétrica" },
    years: "2018 – 2021",
  },
  {
    school: "Instituto Federal Fluminense (IFF)",
    degree: { en: "B.Sc. in Control and Automation Engineering", pt: "Bacharelado em Engenharia de Controle e Automação" },
    years: "2013 – 2017",
  },
  {
    school: "Trybe",
    degree: { en: "Full-Stack Web Development Program", pt: "Programa de Desenvolvimento Web Full-Stack" },
    years: "2022 – 2023",
  },
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { en: "Portuguese", pt: "Português" }, level: { en: "Native", pt: "Nativo" } },
  { name: { en: "English", pt: "Inglês" }, level: { en: "Advanced", pt: "Avançado" } },
  { name: { en: "Spanish", pt: "Espanhol" }, level: { en: "Reading", pt: "Leitura" } },
];
