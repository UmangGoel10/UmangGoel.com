export type Project = {
  title: string;
  category: string;
  period: string;
  summary: string;
  insight: string;
  details: string[];
  stack: string[];
  cover: string;
  tone: "blue" | "green" | "orange" | "pink";
  repository?: string;
};

export const githubUsername = "UmangGoel10";

export const profile = {
  name: "Umang Goel",
  github: `https://github.com/${githubUsername}`,
  linkedin: "https://www.linkedin.com/in/umang-goel-7a0b52311/",
  email: "f20240641@goa.bits-pilani.ac.in",
};

export const projects: Project[] = [
  {
    title: "Tessera",
    category: "Agent infrastructure",
    period: "Research in progress",
    summary: "An evidence-first memory layer for AI agents.",
    insight: "Trace a belief back to its evidence.",
    details: [
      "Tessera explores how an agent can retain what it learns while keeping track of where each claim came from.",
      "The proposed architecture separates source evidence, the retrieval index, and versioned beliefs. That separation is designed to make changing or conflicting information easier to trace.",
    ],
    stack: ["Agent memory", "Retrieval", "Systems design"],
    cover: "/art/tessera.webp",
    tone: "blue",
    repository: "Tessera",
  },
  {
    title: "RouterRL",
    category: "Reinforcement learning",
    period: "Jun – Jul 2026",
    summary: "An LLM router that learns where to spend a fixed token budget.",
    insight: "13.5% higher response quality in the benchmark.",
    details: [
      "I framed adaptive model selection as a Markov decision process with a 28-dimensional state and five routing actions, under a fixed 10,000-token inference budget.",
      "Across 20,000 queries, the PPO policy achieved 13.5% higher response quality and 22% greater query capacity than the heuristic baselines.",
    ],
    stack: ["Python", "PPO", "LLM routing"],
    cover: "/art/router.webp",
    tone: "green",
    repository: "Router-RL",
  },
  {
    title: "InterviewAI",
    category: "Full-stack AI",
    period: "Jan – Apr 2026",
    summary: "A technical interview that adapts as you think out loud.",
    insight: "Code-review agents work in parallel while you answer.",
    details: [
      "The platform combines real-time, token-level LLM streaming and adaptive questioning with concurrent code-review agents.",
      "I built an asynchronous repository analysis pipeline with specialist assignment and streamed progress updates, then resolved concurrency and reliability issues across sessions and event delivery.",
    ],
    stack: ["React", "Bun", "Python", "Trigger.dev", "BAML"],
    cover: "/art/interview.webp",
    tone: "orange",
    repository: "AI-Interview-Platform",
  },
  {
    title: "Campus Street View",
    category: "Geospatial web app",
    period: "Dec 2025 – Apr 2026",
    summary: "An interactive 360° tour of the BITS Pilani Goa campus.",
    insight: "80+ GPS nodes connect the campus panoramas.",
    details: [
      "I stitched campus photos into high-resolution panoramas and built a web experience for moving between them.",
      "An 80+ node GPS graph powers shortest-path routing. A Leaflet mini-map, live location, fuzzy search, and navigation arrows help visitors find their way.",
    ],
    stack: ["Next.js", "Leaflet", "Photo Sphere Viewer", "Dijkstra’s algorithm"],
    cover: "/art/campus.webp",
    tone: "pink",
  },
];

export const experience = [
  {
    initials: "G",
    tone: "green",
    organization: "GenQuery",
    role: "Software Engineering Intern",
    dates: "May – Jul 2026",
    description: "Built reproducible schema benchmarks and calibrated synthetic data against real-world database schemas.",
    detail: "Designed a deterministic generator for seven graph topologies and 24 seeded domains. Calibrated column distributions across 18,000 schemas and 160,000+ observations, reducing Wasserstein divergence from 8.55 to 0.92.",
  },
  {
    initials: "D",
    tone: "blue",
    organization: "DaSH Lab",
    role: "AI Engineering Intern",
    dates: "Nov 2025 – Jun 2026",
    description: "Profiled on-device LLM inference on Android, from memory and latency to thermal throttling.",
    detail: "Built a telemetry pipeline for llama.cpp and benchmarked 15+ quantization variants across models of 360M to 3.8B parameters.",
  },
  {
    initials: "DS",
    tone: "pink",
    organization: "Developers’ Society",
    role: "AI Vertical Head",
    dates: "Since May 2026",
    description: "Mentor student teams in computer vision, reinforcement learning, and machine learning.",
    detail: "Organize hands-on ML workshops at BITS Pilani, Goa.",
  },
];

export const achievements = [
  { title: "ICPC Regionalist", detail: "Qualified for the 2026 ICPC Regionals.", tone: "orange", symbol: "✳" },
  { title: "Codeforces Specialist", detail: "1597 peak rating.", tone: "blue", symbol: "⌘", href: "https://codeforces.com/profile/UmangGoel19" },
  { title: "100% merit scholarship", detail: "Awarded to the top 2% at BITS Pilani, Goa.", tone: "green", symbol: "✦" },
];

export const stack = [
  { label: "Languages", tone: "blue", tools: ["Python", "TypeScript", "C++", "Java"] },
  { label: "Web & backend", tone: "green", tools: ["React", "Next.js", "Bun", "FastAPI"] },
  { label: "AI & data", tone: "orange", tools: ["PyTorch", "scikit-learn", "LangGraph", "NumPy"] },
  { label: "Infrastructure", tone: "pink", tools: ["Git", "Docker", "MySQL", "Supabase"] },
];
