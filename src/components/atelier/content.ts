export const investigations = [
  {
    slug: "forecasting",
    category: "AI experiments",
    title: "When trees understand time.",
    status: "Completed study · April 2026",
    summary: "Comparing LightGBM and Prophet for short-term electricity load forecasting.",
    body: "A temporal problem, viewed through two different lenses. This study compares Prophet’s additive model with a LightGBM model using lag, rolling and calendar features. Rolling-origin validation keeps future observations out of training. The repository reports better held-out MAPE and RMSE for LightGBM without supplying numeric benchmark results here.",
    detail:
      "The pipeline: hourly demand and temperature → clean and align timestamps → engineer lag and calendar features → rolling-origin evaluation → compare MAPE and RMSE. The research PDF is the primary artifact.",
    tags: ["LightGBM", "Prophet", "Python"],
    href: "/Chandan_Mahapatra_Research_Paper.pdf",
    linkLabel: "Read the research paper",
  },
  {
    slug: "dose-states",
    category: "Prototypes",
    title: "Small states. Calmer routines.",
    status: "Product implementation · DoseLoop",
    summary: "The state model behind a medication companion that feels human.",
    body: "DoseLoop models each dose as planned, taken, skipped or missed. Those explicit states drive the interface and prevent an ambiguous reminder from becoming another source of friction.",
    detail:
      "Planned → taken when confirmed; planned → skipped when deliberately dismissed; planned → missed when the scheduled window passes. This is an implementation note drawn from the existing DoseLoop case study, not a separate clinical experiment.",
    tags: ["State machines", "Product design", "Supabase"],
    href: "/work/doseloop",
    linkLabel: "Explore the DoseLoop case study",
  },
  {
    slug: "system-thinking",
    category: "System thinking",
    title: "Clarity under complexity.",
    status: "Architecture note · TradeVault",
    summary: "Thinking through state, dense interfaces and a path beyond a prototype.",
    body: "TradeVault explores how a trading journal and market context can share one interface. Zustand organizes application state; Recharts handles visualization; reusable visual tokens keep dense screens consistent.",
    detail:
      "The present build uses an in-memory mock server and local storage. A Node.js API, PostgreSQL, live data and LLM coaching are future work. This note distinguishes the working frontend from the planned service layer.",
    tags: ["Architecture", "Zustand", "React"],
    href: "/work/tradevault",
    linkLabel: "Explore the TradeVault case study",
  },
  {
    slug: "ai-workflows",
    category: "Technology exploration",
    title: "Learning to build with AI.",
    status: "Active learning · not a shipped product",
    summary: "An open notebook on LLMs, retrieval, agents and tools.",
    body: "Chandan’s current learning interests include LLMs, retrieval-augmented generation, agentic workflows, MCP and LoRA. These are areas of study, not claims of completed research or deployed systems.",
    detail:
      "The next questions: how should retrieved context ground a response, when does a task need a tool, and how can an agent recover from failure? This entry documents the direction of learning; there is no published benchmark or working demo attached.",
    tags: ["RAG", "MCP", "LLMs"],
    href: "/#contact",
    linkLabel: "Start a conversation",
  },
] as const;
