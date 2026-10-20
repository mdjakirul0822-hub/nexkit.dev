export interface AiModelData {
  id: string;
  name: string;
  provider: string;
  providerUrl: string;
  rank: number;
  tagline: string;
  contextWindow: string;
  contextTokens: number;
  inputPerM: number;
  cachedInputPerM: number;
  outputPerM: number;
  arenaElo: number;
  speedTokPerSec: number;
  benchmarks: {
    reasoning: number;
    coding: number;
    mathematics: number;
    speed: number;
    multimodal: number;
    costEfficiency: number;
  };
  strengths: string[];
  weaknesses: string[];
  idealFor: string;
  architecturalNotes: string;
}

export const TOP_10_MODELS_DATA: AiModelData[] = [
  {
    id: 'claude-opus-5-5',
    name: 'Claude Opus 5.5',
    provider: 'Anthropic',
    providerUrl: 'https://www.anthropic.com/',
    rank: 1,
    tagline: 'Absolute peak intelligence, complex reasoning, and industry-leading coding architecture.',
    contextWindow: '500K tokens',
    contextTokens: 500000,
    inputPerM: 5.0,
    cachedInputPerM: 0.5,
    outputPerM: 25.0,
    arenaElo: 1412,
    speedTokPerSec: 44,
    benchmarks: {
      reasoning: 99,
      coding: 99,
      mathematics: 97,
      speed: 72,
      multimodal: 94,
      costEfficiency: 68,
    },
    strengths: [
      'Unmatched multi-file refactoring and architectural integrity',
      'Exceptional instruction following and edge-case prevention',
      'Industry-leading autonomous code generation with near-zero hallucinations',
      '90% prompt caching discount ($0.50/1M cached)',
    ],
    weaknesses: [
      'Higher premium tier token pricing on output generation ($25/1M)',
      'Moderate generation speed compared to Flash/Sonnet variants',
    ],
    idealFor: 'Complex system architecture, autonomous code generation, multi-step sub-agent synthesis, and high-stakes reasoning.',
    architecturalNotes: 'Claude Opus 5.5 dominates the Arena Leaderboard as the premier reasoning engine. Best deployed as the lead planner or final synthesis agent in hierarchical multi-agent architectures.',
  },
  {
    id: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    provider: 'Google DeepMind',
    providerUrl: 'https://deepmind.google/',
    rank: 2,
    tagline: 'Massive multi-modal analysis and deep integration with native enterprise data pipelines.',
    contextWindow: '5 Million tokens',
    contextTokens: 5000000,
    inputPerM: 1.5,
    cachedInputPerM: 0.375,
    outputPerM: 6.0,
    arenaElo: 1398,
    speedTokPerSec: 88,
    benchmarks: {
      reasoning: 96,
      coding: 95,
      mathematics: 96,
      speed: 91,
      multimodal: 100,
      costEfficiency: 89,
    },
    strengths: [
      'Enormous 5M token context window (can digest entire repositories and hour-long videos)',
      'World-class multi-modal comprehension (audio, video, PDF, diagrams)',
      'High inference velocity (88 tokens/sec) at very attractive pricing ($1.50/1M)',
      'Native Google Cloud & BigQuery ecosystem integration',
    ],
    weaknesses: [
      'Can occasionally be overly verbose in structured JSON responses if not prompted strictly',
    ],
    idealFor: 'Full codebase analysis, long-form video auditing, multi-modal search, and enterprise data pipeline ingestion.',
    architecturalNotes: 'Gemini 4 Argon holds the world record for practical context size (5M tokens). Excellent for ingesting massive documentation sets before handing summaries to reasoning agents.',
  },
  {
    id: 'claude-fable-5-1',
    name: 'Claude Fable 5.1',
    provider: 'Anthropic',
    providerUrl: 'https://www.anthropic.com/',
    rank: 3,
    tagline: 'Highly creative and nuanced "mythos-class" agentic reasoning workflows.',
    contextWindow: '300K tokens',
    contextTokens: 300000,
    inputPerM: 3.5,
    cachedInputPerM: 0.35,
    outputPerM: 17.5,
    arenaElo: 1386,
    speedTokPerSec: 52,
    benchmarks: {
      reasoning: 97,
      coding: 93,
      mathematics: 91,
      speed: 78,
      multimodal: 90,
      costEfficiency: 76,
    },
    strengths: [
      'Exceptional narrative subtlety, tone consistency, and creative problem solving',
      'Nuanced understanding of human intent and multi-turn agent dialogues',
      'Advanced alignment against sycophancy and drift',
    ],
    weaknesses: [
      'Slightly lower raw mathematical benchmark throughput compared to GPT-6 Astra',
    ],
    idealFor: 'Interactive customer workflows, complex simulation environments, executive copy drafting, and philosophical analysis.',
    architecturalNotes: 'Claude Fable 5.1 excels where nuanced persona consistency and deep creative reasoning matter more than pure mathematical benchmarks.',
  },
  {
    id: 'gpt-6-astra',
    name: 'GPT-6 Astra',
    provider: 'OpenAI',
    providerUrl: 'https://openai.com/',
    rank: 4,
    tagline: 'Frontier agent execution, structural mathematics, and advanced scientific reasoning.',
    contextWindow: '256K tokens',
    contextTokens: 256000,
    inputPerM: 4.0,
    cachedInputPerM: 1.0,
    outputPerM: 18.0,
    arenaElo: 1381,
    speedTokPerSec: 58,
    benchmarks: {
      reasoning: 98,
      coding: 96,
      mathematics: 99,
      speed: 82,
      multimodal: 92,
      costEfficiency: 75,
    },
    strengths: [
      'Unsurpassed scientific proof and formal mathematical logic',
      'Robust function calling and schema adherence across complex nested tools',
      'Broad ecosystem tooling support across OpenAI SDK and enterprise connectors',
    ],
    weaknesses: [
      'Smaller context window (256K) compared to Gemini 4 Argon (5M)',
      'Prompt cache discount (75%) is lower than Anthropic (90%)',
    ],
    idealFor: 'Scientific calculations, quantitative finance, algorithmic proofs, and rigid multi-tool schema executions.',
    architecturalNotes: 'GPT-6 Astra is OpenAI flagship reasoning powerhouse, particularly lethal in formal mathematics, quantitative logic, and strict JSON schemas.',
  },
  {
    id: 'claude-sonnet-5-5',
    name: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    providerUrl: 'https://www.anthropic.com/',
    rank: 5,
    tagline: 'Best-in-class blend of ultra-fast output speeds paired with near-frontier intelligence.',
    contextWindow: '300K tokens',
    contextTokens: 300000,
    inputPerM: 2.5,
    cachedInputPerM: 0.25,
    outputPerM: 12.5,
    arenaElo: 1374,
    speedTokPerSec: 96,
    benchmarks: {
      reasoning: 94,
      coding: 97,
      mathematics: 93,
      speed: 95,
      multimodal: 93,
      costEfficiency: 86,
    },
    strengths: [
      'Industry sweet spot between frontier intelligence and blazing output speed (96 tok/s)',
      'Superb coding precision for interactive IDE workflows and code completion',
      'Affordable $2.50/1M input with $0.25/1M cached rates',
    ],
    weaknesses: [
      'Very complex multi-page architectural proofs are better handled by Opus 5.5',
    ],
    idealFor: 'Day-to-day software engineering, pair programming, automated test generation, and real-time chat agents.',
    architecturalNotes: 'Claude Sonnet 5.5 is widely considered the developer workhorse of 2026. Delivers 95% of Opus capability at double the speed and half the cost.',
  },
  {
    id: 'muse-wonder',
    name: 'Muse Wonder',
    provider: 'SpaceXAI / Independent',
    providerUrl: 'https://spacex.com/',
    rank: 6,
    tagline: 'Exceptional spatial understanding and compositional multi-modality processing.',
    contextWindow: '1 Million tokens',
    contextTokens: 1000000,
    inputPerM: 1.2,
    cachedInputPerM: 0.3,
    outputPerM: 4.8,
    arenaElo: 1362,
    speedTokPerSec: 72,
    benchmarks: {
      reasoning: 91,
      coding: 89,
      mathematics: 93,
      speed: 86,
      multimodal: 98,
      costEfficiency: 90,
    },
    strengths: [
      'Breakthrough spatial reasoning (CAD diagrams, 3D topology, physics simulations)',
      'Highly competitive pricing ($1.20 input / $4.80 output per 1M)',
      '1 Million token context handling',
    ],
    weaknesses: [
      'Less widespread third-party library wrapper support than OpenAI or Anthropic',
    ],
    idealFor: 'Engineering blueprints, physical simulations, geospatial analysis, and robotics planning.',
    architecturalNotes: 'Muse Wonder shines in specialized spatial-temporal domains and physical systems reasoning.',
  },
  {
    id: 'gpt-6-1-sol',
    name: 'GPT-6.1 Sol',
    provider: 'OpenAI',
    providerUrl: 'https://openai.com/',
    rank: 7,
    tagline: 'Advanced multi-step orchestration logic with state-of-the-art agent efficiency.',
    contextWindow: '256K tokens',
    contextTokens: 256000,
    inputPerM: 1.8,
    cachedInputPerM: 0.45,
    outputPerM: 7.2,
    arenaElo: 1358,
    speedTokPerSec: 85,
    benchmarks: {
      reasoning: 92,
      coding: 92,
      mathematics: 94,
      speed: 90,
      multimodal: 88,
      costEfficiency: 88,
    },
    strengths: [
      'Specialized in autonomous multi-agent task delegation and step coordination',
      'Low latency decision-making for tool invocation loops',
      'Balanced pricing ($1.80/1M input)',
    ],
    weaknesses: [
      'Slightly lower raw reasoning depth than flagship GPT-6 Astra',
    ],
    idealFor: 'Agentic supervisors, task routers, workflow orchestrators, and automated background jobs.',
    architecturalNotes: 'Designed specifically to orchestrate sub-agents, parse responses, and dispatch tool calls with minimal token overhead.',
  },
  {
    id: 'deepseek-v4-1-flash',
    name: 'DeepSeek V4.1 Flash',
    provider: 'DeepSeek',
    providerUrl: 'https://www.deepseek.com/',
    rank: 8,
    tagline: 'Hyper-disruptive value; features near-frontier coding capability at a fraction of the cost.',
    contextWindow: '128K tokens',
    contextTokens: 128000,
    inputPerM: 0.08,
    cachedInputPerM: 0.008,
    outputPerM: 0.20,
    arenaElo: 1352,
    speedTokPerSec: 124,
    benchmarks: {
      reasoning: 90,
      coding: 94,
      mathematics: 92,
      speed: 99,
      multimodal: 80,
      costEfficiency: 100,
    },
    strengths: [
      'Shockingly inexpensive: $0.08 per 1M input tokens and $0.008 per 1M cached tokens',
      'Ultra-fast generation speed (124 tokens/sec)',
      'Exceptional coding logic and algorithmic problem solving',
      'Massive 98% monthly cost reduction in high-volume agent loops',
    ],
    weaknesses: [
      'Smaller context window (128K) compared to 5M on Gemini',
      'Multimodal capabilities are more limited than Gemini or Claude',
    ],
    idealFor: 'High-frequency sub-agent loops, automated linting, test suites, high-volume batch processing, and startup MVPs.',
    architecturalNotes: 'The ultimate economics disruptor. In multi-agent pipelines, 90% of intermediate tool calls should be delegated to DeepSeek V4.1 to reduce API bills by over 80%.',
  },
  {
    id: 'grok-4-6',
    name: 'Grok 4.6',
    provider: 'xAI',
    providerUrl: 'https://x.ai/',
    rank: 9,
    tagline: 'Massive multi-token context handling with real-time web grounding pipelines.',
    contextWindow: '2 Million tokens',
    contextTokens: 2000000,
    inputPerM: 2.0,
    cachedInputPerM: 0.5,
    outputPerM: 8.0,
    arenaElo: 1344,
    speedTokPerSec: 90,
    benchmarks: {
      reasoning: 89,
      coding: 88,
      mathematics: 90,
      speed: 92,
      multimodal: 89,
      costEfficiency: 82,
    },
    strengths: [
      'Real-time live internet grounding and X stream context',
      'Generous 2M token context window',
      'Fast inference speeds (90 tokens/sec)',
    ],
    weaknesses: [
      'Slightly lower formal coding verification score than Sonnet 5.5',
    ],
    idealFor: 'Breaking news synthesis, trend analysis, social sentiment extraction, and real-time research.',
    architecturalNotes: 'Unrivaled when answers require up-to-the-minute real-world knowledge and real-time social context.',
  },
  {
    id: 'kimi-k3',
    name: 'Kimi K3',
    provider: 'Moonshot AI',
    providerUrl: 'https://moonshot.cn/',
    rank: 10,
    tagline: 'Leading open-weights/localized infrastructure model optimizing extreme context processing.',
    contextWindow: '2 Million tokens',
    contextTokens: 2000000,
    inputPerM: 0.35,
    cachedInputPerM: 0.0875,
    outputPerM: 1.10,
    arenaElo: 1338,
    speedTokPerSec: 80,
    benchmarks: {
      reasoning: 88,
      coding: 86,
      mathematics: 88,
      speed: 87,
      multimodal: 85,
      costEfficiency: 95,
    },
    strengths: [
      'Highly economical long-context pricing ($0.35/1M input for 2M context)',
      'Superb document indexing and needle-in-a-haystack retrieval',
      'Flexible deployment options',
    ],
    weaknesses: [
      'English coding nuances can occasionally lag slightly behind Claude Sonnet 5.5',
    ],
    idealFor: 'Legal document review, technical manual ingestion, localized enterprise hosting, and long context search.',
    architecturalNotes: 'Moonshot Kimi K3 delivers exceptional long-context document synthesis at a fraction of Western frontier pricing.',
  },
];

export interface ModelMatchup {
  slug: string;
  modelAId: string;
  modelBId: string;
  title: string;
  tagline: string;
  verdictWinner: string;
  verdictSummary: string;
}

export const FEATURED_MATCHUPS: ModelMatchup[] = [
  {
    slug: 'claude-opus-5-5-vs-gpt-6-astra',
    modelAId: 'claude-opus-5-5',
    modelBId: 'gpt-6-astra',
    title: 'Claude Opus 5.5 vs GPT-6 Astra',
    tagline: 'The battle for the absolute frontier: Anthropics reasoning master vs OpenAIs scientific titan.',
    verdictWinner: 'claude-opus-5-5',
    verdictSummary: 'Claude Opus 5.5 clinches #1 with superior multi-file codebase refactoring, larger 500K context, and a 90% prompt caching discount, while GPT-6 Astra leads narrowly in pure formal mathematics.',
  },
  {
    slug: 'gemini-4-argon-vs-claude-opus-5-5',
    modelAId: 'gemini-4-argon',
    modelBId: 'claude-opus-5-5',
    title: 'Gemini 4 Argon vs Claude Opus 5.5',
    tagline: 'Massive 5M Context vs Supreme Architectural Reasoning.',
    verdictWinner: 'tie',
    verdictSummary: 'Claude Opus 5.5 wins on pure code correctness and software architecture, but Gemini 4 Argon dominates for large repository ingestion (5M tokens) and multi-modal analysis at 1/3rd the price.',
  },
  {
    slug: 'deepseek-v4-1-flash-vs-claude-sonnet-5-5',
    modelAId: 'deepseek-v4-1-flash',
    modelBId: 'claude-sonnet-5-5',
    title: 'DeepSeek V4.1 Flash vs Claude Sonnet 5.5',
    tagline: 'The Cost Disrupter ($0.08/1M) vs The Developer Gold Standard.',
    verdictWinner: 'tie',
    verdictSummary: 'Claude Sonnet 5.5 offers higher precision and richer context (300K vs 128K), but DeepSeek V4.1 Flash provides 90% of the capability at 1/30th the cost, making it the supreme sub-agent engine.',
  },
  {
    slug: 'claude-fable-5-1-vs-gpt-6-1-sol',
    modelAId: 'claude-fable-5-1',
    modelBId: 'gpt-6-1-sol',
    title: 'Claude Fable 5.1 vs GPT-6.1 Sol',
    tagline: 'Nuanced Agentic Dialogue vs Multi-Step Task Orchestration.',
    verdictWinner: 'claude-fable-5-1',
    verdictSummary: 'Claude Fable 5.1 excels in nuanced human alignment and creative problem solving, while GPT-6.1 Sol delivers higher throughput and lower API pricing for rapid tool dispatch.',
  },
  {
    slug: 'grok-4-6-vs-gemini-4-argon',
    modelAId: 'grok-4-6',
    modelBId: 'gemini-4-argon',
    title: 'Grok 4.6 vs Gemini 4 Argon',
    tagline: 'Real-Time Web Grounding vs Deep Enterprise Ingestion.',
    verdictWinner: 'gemini-4-argon',
    verdictSummary: 'Gemini 4 Argon leads with a massive 5M token window and superior multimodal reasoning, while Grok 4.6 remains unmatched for real-time live web and social context.',
  },
  {
    slug: 'kimi-k3-vs-deepseek-v4-1-flash',
    modelAId: 'kimi-k3',
    modelBId: 'deepseek-v4-1-flash',
    title: 'Kimi K3 vs DeepSeek V4.1 Flash',
    tagline: 'Extreme 2M Context Document Indexing vs High-Speed Coding Value.',
    verdictWinner: 'deepseek-v4-1-flash',
    verdictSummary: 'DeepSeek V4.1 Flash wins for coding, testing, and agent execution speed, whereas Kimi K3 is the superior pick for ingesting thousands of pages of PDF and legal documentation.',
  },
];

export function getModelById(id: string): AiModelData | undefined {
  return TOP_10_MODELS_DATA.find((m) => m.id === id);
}

export function getMatchupBySlug(slug: string): ModelMatchup | undefined {
  return FEATURED_MATCHUPS.find((m) => m.slug === slug);
}
