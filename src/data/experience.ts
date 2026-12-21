import type { Localized } from "../i18n/types";
import type { PlaceId } from "./places";

export interface Experience {
  id: string;
  company: string;
  role: Localized;
  /** ISO "YYYY-MM" */
  start: string;
  end: string;
  place: PlaceId;
  location: Localized;
  context?: Localized;
  highlights: Localized<string[]>;
  stack: string[];
}

/** Chronological order: the map tells the story oldest → newest. */
export const experience: Experience[] = [
  {
    id: "lexart",
    company: "Lexart Labs",
    role: { en: "Full-Stack Engineer", pt: "Engenheiro Full-Stack" },
    start: "2023-05",
    end: "2023-08",
    place: "montevideo",
    location: { en: "Montevideo, Uruguay · Remote", pt: "Montevidéu, Uruguai · Remoto" },
    highlights: {
      en: [
        "Built Vue.js interfaces from Figma designs for a service-contracting module of an export-oriented beverage company.",
        "Integrated the screens with backend services and validated every flow with QA.",
      ],
      pt: [
        "Construí interfaces em Vue.js a partir de designs no Figma para o módulo de contratação de serviços de uma empresa de bebidas voltada à exportação.",
        "Integrei as telas aos serviços de backend e validei cada fluxo com o time de QA.",
      ],
    },
    stack: ["Vue.js", "Figma", "REST APIs", "QA"],
  },
  {
    id: "inside-the-box",
    company: "Inside the Box",
    role: { en: "Software Developer", pt: "Desenvolvedor de Software" },
    start: "2023-09",
    end: "2024-10",
    place: "florianopolis",
    location: { en: "Florianópolis, SC, Brazil", pt: "Florianópolis, SC, Brasil" },
    highlights: {
      en: [
        "Shipped and maintained production mobile apps in React Native (Expo) and web apps in React, TypeScript throughout.",
        "Built the Node.js services behind them, over MySQL with Prisma ORM.",
        "Worked directly with customers to clarify requirements and troubleshoot live production issues.",
      ],
      pt: [
        "Entreguei e mantive apps mobile em produção com React Native (Expo) e apps web em React, tudo em TypeScript.",
        "Construí os serviços Node.js por trás deles, sobre MySQL com Prisma ORM.",
        "Trabalhei direto com os clientes para esclarecer requisitos e resolver problemas em produção.",
      ],
    },
    stack: ["React Native", "Expo", "React", "TypeScript", "Node.js", "MySQL", "Prisma"],
  },
  {
    id: "vituax",
    company: "Vituax",
    role: { en: "Software Developer → Product Engineer", pt: "Desenvolvedor de Software → Product Engineer" },
    start: "2024-10",
    end: "2026-07",
    place: "saoPaulo",
    location: { en: "São Paulo, Brazil · Remote", pt: "São Paulo, Brasil · Remoto" },
    context: {
      en: "White-label, multi-tenant private cloud (IaaS) platform.",
      pt: "Plataforma de nuvem privada (IaaS) white-label e multi-tenant.",
    },
    highlights: {
      en: [
        "Owned the full development lifecycle of the platform, from architecture to production operations.",
        "Built VIX-IA: an LLM feature (OpenAI, with Anthropic as fallback) that turns a plain-language request into a validated VM configuration.",
        "Designed the multi-tenant PostgreSQL data model, where tenant isolation was the real security boundary.",
        "Built pay-as-you-go billing and metering, from per-tenant usage events to customer-facing statements.",
      ],
      pt: [
        "Fui dono de todo o ciclo de desenvolvimento da plataforma, da arquitetura à operação em produção.",
        "Criei o VIX-IA: uma feature de LLM (OpenAI, com Anthropic como fallback) que transforma um pedido em linguagem natural em uma configuração de VM validada.",
        "Desenhei o modelo de dados multi-tenant em PostgreSQL, em que o isolamento entre clientes era a fronteira real de segurança.",
        "Construí o billing e a medição pay-as-you-go, dos eventos de consumo por cliente até os extratos de uso.",
      ],
    },
    stack: ["Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker", "OpenAI", "Anthropic", "LXD / KVM"],
  },
  {
    id: "neoelo",
    company: "Neoelo by Upix",
    role: { en: "Software & Data Engineer · Part-time", pt: "Engenheiro de Software e Dados · Meio período" },
    start: "2025-02",
    end: "2025-10",
    place: "saoPaulo",
    location: { en: "São Paulo, Brazil · Remote", pt: "São Paulo, Brasil · Remoto" },
    highlights: {
      en: [
        "Turned a business problem with no spec into a shipped product: area lookup and quotation by geographic coverage.",
        "Designed the PostgreSQL schema for encoded geospatial data, indexed for fast spatial queries.",
        "Owned the ETL for KMZ/KML and XML from multiple providers, surfacing bad records instead of corrupting results.",
      ],
      pt: [
        "Transformei um problema de negócio sem especificação em produto entregue: consulta de área e cotação por cobertura geográfica.",
        "Desenhei o schema PostgreSQL para dados geoespaciais codificados, indexado para consultas espaciais rápidas.",
        "Fui dono do ETL de KMZ/KML e XML de vários fornecedores, expondo registros ruins em vez de corromper os resultados.",
      ],
    },
    stack: ["PostgreSQL", "Geospatial", "ETL", "KMZ / KML", "XML"],
  },
  {
    id: "bashi",
    company: "Bashi AI",
    role: { en: "Software Engineer AI · Full Stack, AI & Platform", pt: "Software Engineer AI · Full Stack, IA e Plataforma" },
    start: "2026-08",
    end: "2026-12",
    place: "miami",
    location: { en: "U.S.-based startup · Remote", pt: "Startup dos EUA · Remoto" },
    context: {
      en: "Early-stage startup building AI underwriting infrastructure for lenders in emerging markets.",
      pt: "Startup em estágio inicial construindo infraestrutura de underwriting com IA para credores em mercados emergentes.",
    },
    highlights: {
      en: [
        "Founding engineering team: helped build the production AI underwriting platform from the ground up.",
        "Integrated Claude to write credit memos and answer questions over documents, every output linked to its source evidence.",
        "Built RAG for document Q&A and a Python pipeline processing ~500 documents a day, with OCR and SQS-based recovery.",
        "Led the production migration from SQLite to PostgreSQL. 345+ merged PRs and 660+ code reviews.",
      ],
      pt: [
        "Time fundador de engenharia: ajudei a construir do zero a plataforma de underwriting com IA em produção.",
        "Integrei o Claude para escrever memorandos de crédito e responder perguntas sobre documentos, com cada resposta ligada à evidência de origem.",
        "Construí RAG para perguntas sobre documentos e um pipeline Python que processa ~500 documentos por dia, com OCR e recuperação via SQS.",
        "Liderei a migração de SQLite para PostgreSQL em produção. 345+ PRs mergeados e 660+ code reviews.",
      ],
    },
    stack: ["Python", "Django", "Anthropic API", "OpenAI API", "RAG", "PostgreSQL", "AWS SQS", "React", "TypeScript"],
  },
];
