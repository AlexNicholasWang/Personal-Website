type Research = {
  title: string;
  group: string;
  advisor: string;
  description: string;
};

export const featuredResearch: (Research & { illustration: "flow" | "graph" | "vision" })[] = [
  {
    title: "Decomposition of Equity Order Flow for Return Forecasting",
    group: "UCLA · Mathematical & Statistical Finance Group",
    advisor: "Prof. Mihai Cucuringu",
    description: "I use high-frequency limit order book data to separate components of order flow and study which ones help forecast short-horizon returns.",
    illustration: "flow",
  },
  {
    title: "Random Walks on Expander Graphs",
    group: "UCLA · Directed Reading Program",
    advisor: "Daniel Rui",
    description: "Studied mixing-time tradeoffs in iterated replacement and zig-zag products. Presented the work at the UCLA DRP Colloquium.",
    illustration: "graph",
  },
  {
    title: "Efficiency of Multimodal Models",
    group: "UCLA · StarAI Lab",
    advisor: "Daniel Israel",
    description: "Studied the tradeoff between computational efficiency and image classification accuracy for multimodal models on ImageNet.",
    illustration: "vision",
  },
];

export const additionalResearch: Research[] = [
  {
    title: "Random Walks and Expander Graphs",
    group: "University of Delaware · GEMS REU",
    advisor: "Prof. Sebastian Cioaba",
    description: "Studied the structural properties of expander graphs and their connections to probability and spectral graph theory.",
  },
  {
    title: "Low-Rank Bandits for Model Adaptation",
    group: "UCLA · BruinML Group",
    advisor: "William Chang",
    description: "Co-developed a low-rank bandit algorithm for adapting pretrained models and worked on stability guarantees for multi-agent systems.",
  },
];

export const experience = [
  {
    company: "Manispace Capital", initials: "MC", role: "Quantitative Developer Intern",
    date: "Jun 2026 – Aug 2026", place: "New York, NY",
    description: "Built news-event backtesting tools and worked on futures research. Ported a return-forecasting model from MATLAB to Python and added batch runs to the team’s backtesting framework.",
  },
  {
    company: "Golden Keys Realty Group", initials: "GK", role: "Software Engineer Intern",
    date: "Jan 2026 – Mar 2026", place: "Elkton, MD",
    description: "Worked on a tenant dashboard and customer service tools.",
  },
  {
    company: "Speeder Solutions LLC", initials: "SS", role: "Software Engineer Intern",
    date: "Jun 2025 – Aug 2025", place: "New Castle, DE",
    description: "Worked on AI-assisted photo processing and apparel production software.",
  },
];

export const projects = [
  { name: "Sophron AI", kind: "AI for software engineering", description: "An AI agent for making and testing changes in unfamiliar codebases.", url: "https://sophronai.org" },
  { name: "LA Pokerbots", kind: "Poker AI · Python · Monte Carlo", description: "A student-run AI competition. I also built a Python poker engine using Monte Carlo simulation and opponent modeling.", url: "https://github.com/AlexNicholasWang/LAPokerbots" },
  { name: "Euler’s Chess Engine", kind: "C++ · Game AI", description: "A chess engine using minimax search, alpha-beta pruning, and transposition tables.", url: "https://eulerchessengine.site/" },
  { name: "Keyfolio", kind: "Full-stack platform", description: "A property management platform for landlords and tenants.", url: "https://goldenkeyscapital.app/" },
  { name: "Cosmas", kind: "AI assistant", description: "An AI assistant for navigating public benefits eligibility.", url: "https://cosmas.cfd/" },
  { name: "InkWells", kind: "AI photo editing", description: "An AI-powered photo editor.", url: "https://inkwell.pics/" },
  { name: "TON-619", kind: "Physics simulation", description: "A black hole simulation inspired by one of the largest known black holes.", url: "https://ton619.cfd/" },
  { name: "Tic-Tac-Toe Solver", kind: "Game theory", description: "An interactive solver that demonstrates optimal play.", url: "https://tictactoesolver.fun/" },
];

export const coursework = [
  "Calculus", "Multivariable Calculus", "Linear Algebra", "Differential Equations",
  "Discrete Mathematics", "Abstract Linear Algebra", "Applied Numerical Methods", "Probability & Statistics",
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
