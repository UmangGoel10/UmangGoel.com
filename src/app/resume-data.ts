// Transcribed from public/umang-goel-resume.pdf (Umang's résumé, December 2026).
// Wording is kept; only spacing, product capitalisation and a duplicated
// "NumPy" were tidied. Edit both together when the résumé changes.

export const resumePdf = "/umang-goel-resume.pdf";

export type ResumeEntry = {
  title: string;
  subtitle?: string;
  meta?: string;
  dates?: string;
  points: string[];
  /** A slug in github-repositories.ts, when the work has a public repository. */
  repository?: string;
};

export const education: ResumeEntry = {
  title: "BITS Pilani, K K Birla Goa Campus",
  subtitle: "BE (Hons) Computer Science · South Goa",
  dates: "Aug 2024 – May 2028",
  meta: "CGPA 9.48",
  points: [],
};

export const workExperience: ResumeEntry[] = [
  {
    title: "SWE Intern",
    subtitle: "GenQuery Technology Services Private Limited",
    meta: "Internship",
    dates: "May 2026 – Jul 2026",
    points: [
      "Built a deterministic synthetic schema generator supporting 7 graph topologies, 24 seeded domains, and configurable schema complexity, producing reproducible schemas for benchmarking.",
      "Analyzed 22,989 real-world schemas using graph metrics, distributional analysis, and bootstrap resampling to compare synthetic and real-world schema structure.",
      "Calibrated schema column distributions using 18,391 schemas and 160K+ column observations, using parameter sweeps and held-out validation to reduce Wasserstein divergence from 8.55 to 0.92.",
    ],
  },
  {
    title: "AI Engineering Intern",
    subtitle: "DaSH Lab",
    meta: "Part-time · On-site, South Goa",
    dates: "Jan 2026 – Apr 2026",
    points: [
      "Built a real-time profiling pipeline for llama.cpp on Android, capturing CPU, memory, and thermal telemetry to evaluate on-device model inference.",
      "Benchmarked 15+ quantized model variants spanning 360M–3.8B parameters, analyzing inference latency and memory trade-offs for resource-constrained devices.",
      "Investigated thermal throttling and its impact on inference latency under sustained workloads, identifying optimization targets for on-device inference.",
    ],
  },
];

export const resumeProjects: ResumeEntry[] = [
  {
    title: "Real-Time Multi-Agent AI Interview Platform",
    dates: "Jan 2026 – Apr 2026",
    repository: "AI-Interview-Platform",
    points: [
      "Built a full-stack real-time AI interview platform using React, Bun, Postgres and Python, with token-level LLM streaming, adaptive questioning, and concurrent code-review agents backed by immutable state and turn budgets.",
      "Engineered an asynchronous repository analysis pipeline using Trigger.dev and BAML, with manifest-first GitHub fetching, specialist assignment, chunk-digest map-reduce, and SSE streaming for real-time progress updates.",
      "Resolved 13 concurrency, reliability, and security issues, including session races, timing attacks, JWT exposure, silent event loss, and pipeline hangs, strengthening authentication, state management, agent isolation, and failure recovery.",
    ],
  },
  {
    title: "Legal Document OCR Microservice",
    dates: "Feb 2026 – Mar 2026",
    points: [
      "Built an end-to-end OCR pipeline for Bengali and English legal documents (typed and handwritten), classifying record types and extracting structured fields, returning validated JSON via an API with 85% field-level accuracy.",
      "Designed a vision-first extraction system using frontier VLMs orchestrated through BAML with typed schemas, per-field confidence scoring, and cross-provider fallback, cutting validation costs by ~98% via cost-aware routing.",
    ],
  },
  {
    title: "RouterRL: Budget-Constrained LLM Routing",
    dates: "Feb 2026 – Mar 2026",
    repository: "Router-RL",
    points: [
      "RL router: formulated budget-constrained LLM routing as a Markov Decision Process in Gymnasium, designing a 28-dimensional state space with five routing actions corresponding to different LLMs.",
      "Policy evaluation: optimized the routing policy using Proximal Policy Optimization (PPO), engineering a multi-objective reward function that maximised response quality while penalising token consumption and budget exhaustion.",
      "Outperformed heuristic baselines, achieving 13.5% higher response quality while serving 22% more queries under the same fixed 10K-token budget.",
    ],
  },
];

export const skills = [
  { label: "Programming languages", items: ["Python", "Java", "C++", "C", "TypeScript", "JavaScript"] },
  {
    label: "Frameworks & libraries",
    items: ["React", "Node.js", "Express", "FastAPI", "NumPy", "HTTP", "PostgreSQL", "Redis", "Spring Boot", "Next.js", "Flask", "Pandas", "scikit-learn", "PyTorch", "TensorFlow", "MongoDB", "Vercel"],
  },
  { label: "Tools & platforms", items: ["Git", "GitHub", "GitLab", "Docker", "Kubernetes", "Redis", "Kafka"] },
];

export const awards = [
  "Qualified for ICPC Regionals 2026.",
  "Achieved All India Rank 4629 in JEE Advanced among 180,000 candidates.",
  "Ranked in the top 150 participants internationally in the Southeast Asian Mathematical Olympiad (SEAMO).",
  "Qualified for the final level of the National Mathematics Talent Contest (NMTC).",
];

export const scholarship: ResumeEntry = {
  title: "Merit Scholarship",
  points: [
    "100% merit scholarship awarded to the top 1% of students.",
    "Granted for consistent academic excellence at BITS Goa over the past 4 semesters.",
  ],
};

export const leadership: ResumeEntry = {
  title: "AI Vertical Head, Developers’ Society",
  subtitle: "Strengthening the BITS Goa student community",
  points: [
    "Led and mentored teams across machine learning and NLP projects, supporting projects from ideation through implementation.",
    "Organized hands-on workshops on ML fundamentals for a 300+ member student community.",
  ],
};

export const teaching: ResumeEntry = {
  title: "Teaching Assistant",
  subtitle: "Computer Programming",
  points: [
    "Chosen as a First Degree Teaching Assistant for the Computer Programming course with over 1000 students, under Prof Swaroop Joshi.",
    "Developed a script to detect plagiarism and provide individualized feedback for lab submissions.",
  ],
};
