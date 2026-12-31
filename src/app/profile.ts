export const LA_POKERBOTS_URL = "https://www.lapokerbots.com/";

type Research = {
  title: string;
  group: string;
  advisor: string;
  description: string;
  illustration?: "flow" | "drp-poster" | "starai" | "vast";
};

export const featuredResearch: Research[] = [
  {
    title: "Decomposition of Equity Order Flow for Return Forecasting",
    group: "UCLA · Mathematical & Statistical Finance Group",
    advisor: "Prof. Mihai Cucuringu",
    description: "I use high-frequency limit order book data to separate components of order flow and study which ones help forecast short-horizon returns.",
    illustration: "flow",
  },
  {
    title: "Expander Graphs & Applications",
    group: "UCLA · Directed Reading Program",
    advisor: "Daniel Rui",
    description: "Presented at the UCLA DRP Colloquium on how eigenvalues govern random-walk mixing and how graph powering and the zig-zag product yield constant-degree expanders. Discussed applications to error correction and log-space undirected connectivity.",
    illustration: "drp-poster",
  },
  {
    title: "Efficiency of Multimodal Models",
    group: "UCLA · StarAI Lab",
    advisor: "Daniel Israel",
    description: "Studied the tradeoff between computational efficiency and image classification accuracy for multimodal models on ImageNet.",
    illustration: "starai",
  },
  {
    title: "Formal Verification of Data Movement Algorithms",
    group: "UCLA · VAST Lab · Undergraduate Researcher",
    advisor: "Chengyue Wang",
    description: "Developing proofs and worked examples in Lean 4 to formalize properties of data movement algorithms used in hardware.",
    illustration: "vast",
  },
];

type Experience = {
  company: string;
  logo?: string;
  role: string;
  date?: string;
  place?: string;
  description: string;
};

export const experience: Experience[] = [
  {
    company: "Dreach (YC P26)", logo: "dreach", role: "Software Engineer Intern",
    date: "Sep 2026 – Dec 2026", place: "San Francisco Bay Area",
    description: "AI Agents & Backend Systems",
  },
  {
    company: "Manispace Capital", logo: "manispace-capital", role: "Quantitative Developer Intern",
    date: "Jun 2026 – Aug 2026", place: "New York, NY",
    description: "Systemic Equities & Commodities",
  },
  {
    company: "Speeder Solutions LLC", logo: "speeder-solutions", role: "Software Engineer Intern",
    date: "Jun 2025 – Aug 2025", place: "New Castle, DE",
    description: "AI Photo Processing",
  },
];

export const projects = [
  { name: "Sophron AI", logo: "sophron-ai", recognition: "Top 10% of the Y Combinator Fall 2026 batch", kind: "AI for software engineering", description: "An AI agent for making and testing changes in unfamiliar codebases.", url: "https://sophronai.org" },
  { name: "LA Pokerbots", logo: "la-pokerbots", kind: "Poker AI · Python · Monte Carlo", description: "A student-run AI competition. I also built a Python poker engine using Monte Carlo simulation and opponent modeling.", url: LA_POKERBOTS_URL },
  { name: "Euler Chess Engine", logo: "euler-chess-engine", kind: "C++ · Game AI", description: "A chess engine using minimax search, alpha-beta pruning, and transposition tables.", url: "https://eulerchessengine.site/" },
];

export const coursework = [
  "Calculus", "Multivariable Calculus", "Linear Algebra", "Differential Equations",
  "Discrete Mathematics", "Abstract Linear Algebra",
];

export const skills = [
  { group: "Languages", items: "Python, C++, Java, TypeScript/JavaScript, SQL, Swift" },
  { group: "ML and scientific computing", items: "PyTorch, NumPy, SciPy, Pandas, reinforcement learning, model fine-tuning" },
  { group: "Frameworks and tools", items: "FastAPI, React, SQLAlchemy, PostgreSQL, Docker, Git, CI/CD" },
];

export const awards = [
  "National Merit Scholar Finalist", "Mathematics Department Honor (Honorable Mention)",
  "November 14 Award", "RIT Presidential Scholarship", "DIAA Scholar-Athlete Award",
  "Delaware State Champion", "Delaware All-State Athlete",
];
