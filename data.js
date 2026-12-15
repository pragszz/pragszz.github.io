/* All words and numbers on the site live here. Edit this file to update the portfolio.
   Every metric comes from Pragya's résumé or the project repositories.
   Project pages show only a description, results and the tools used:
   no architecture or method details. */
window.SITE = {
  name: "Pragya Singhal",
  first: "Pragya",
  email: "pragyasinghal17@gmail.com",
  github: "https://github.com/pragszz",
  linkedin: "https://www.linkedin.com/in/singhal-pragya/",

  /* To show a photo, put it next to index.html and set e.g. photo: "me.jpg". */
  photo: "me.jpg",

  headline: "Somewhere between overthinking and engineering.",
  intro: "MS in AI at Plaksha University (2027) · BSc Mathematics, UBC · previously ML and GenAI at Ensuredit.",

  /* The moving ribbon on the home page. */
  ribbon: ["Machine learning", "AI agents", "LLM security", "Computer vision", "Climate AI", "Evaluation"],

  projects: [
    {
      id: "caughtin4k",
      title: "Caught in 4K",
      sub: "A trust layer between untrusted content and AI, so assistants act only on verified facts",
      when: "Nov 2026 – now",
      where: "AI in Practice · Plaksha University",
      team: "Two-person team",
      repo: "https://github.com/pragszz/TrustLens/tree/multi-agent-stage",
      desc: "Caught in 4K is a trust layer that sits between untrusted content and an AI. It checks each item against its own photos, text and details, blocks instructions hidden for the AI, and passes only verified facts to the assistant, while an AI attacker keeps testing the defence. Built first for marketplace listings, it works across domains, from shopping to documents such as PDFs and résumés. The name is slang for being caught red-handed, with clear evidence.",
      results: [
        ["33% → 0%", "assistant runs hijacked, without and with Caught in 4K"],
        ["84–89%", "of attacks caught"],
        ["0.98", "AUROC, at best"],
        ["1.2%", "of honest listings wrongly blocked, when 1% of the catalogue is poisoned"]
      ],
      tech: ["Python", "LangGraph", "Qwen3-VL", "Prompt Guard 2", "Marqo", "RapidOCR", "vLLM", "MCP", "FastAPI", "React", "DVC", "MLflow"]
    },
    {
      id: "physiheat",
      title: "PhysiHeat",
      sub: "Deep-learning emulation of street-level heat stress: a strong baseline first, then new architectures to beat it",
      when: "Nov 2026 – now",
      where: "Deep Learning · Plaksha University",
      team: "Team of three: Soham, Neeti and Pragya",
      repo: "https://github.com/pragszz/physiheat",
      status: "In progress",
      desc: "Street-level heat stress depends on shade, walls and open sky, and the physics simulations that map it are slow. PhysiHeat trains deep-learning models to produce the same heat maps in milliseconds. We started by building a baseline, reproducing a published NeurIPS 2023 model, and are now exploring new architectures to beat it, each tested on neighbourhoods and heatwave days the model has never seen. Applying the model to planning questions in Delhi is the next step and still in the works.",
      results: [
        ["~12 ms", "per 1 m map tile, instead of a full physics run"],
        ["4.11 °C", "error (MAE) of the reproduced NeurIPS 2023 baseline"],
        ["0.81", "R² of that baseline"],
        ["45", "urban areas in the dataset"]
      ],
      tech: ["Python", "PyTorch", "LightGBM", "SOLWEIG", "ERA5", "Google Earth Engine"]
    },
    {
      id: "sundance",
      title: "83 films. Ten bids.",
      sub: "Predicting which Sundance films a streaming service should bid on, before audiences decide",
      when: "Nov 2026",
      where: "ML for Business Analytics · Plaksha University",
      team: "Team of three: Pragya, Archit and Neeti",
      repo: "https://github.com/pragszz/sundance-acquisitions",
      desc: "Every January a streaming service sees dozens of Sundance premieres and can seriously bid on maybe ten. The usual shortcut is to back the famous director. We built models on nine years of festival line-ups (2014\u20132022) and tested them the way a buyer would face it: each year ranked blind, using only earlier festivals. The models beat the famous-director rule in every test year, and spotted breakout films from first-time directors that the shortcut ignores.",
      results: [
        ["70%", "of the popularity gap closed, against 44% for director fame"],
        ["6 / 6", "test years in which the model beat director fame"],
        ["43%", "of picks in the year's top ten, against 25% for director fame"],
        ["47%", "of the quality gap closed, where director fame scores −27%"]
      ],
      note: "Gap closed: 0% is a random list of ten films, 100% is the best possible list in hindsight.",
      tech: ["Python", "scikit-learn", "pandas", "IMDb data", "Wikidata", "Plotly"]
    },
    {
      id: "chaos",
      title: "Choose Your Chaos",
      sub: "An interactive comic game that builds awareness of women's safety in India",
      when: "Nov 2026",
      where: "Human–Computer Interaction · Plaksha University",
      team: "Team project, repository led by Neeti Kurulkar",
      repo: "https://github.com/neeti-kurulkar/choose-your-chaos",
      live: "https://neeti-kurulkar.github.io/choose-your-chaos/",
      desc: "Choose Your Chaos is an interactive comic game about women's safety in India. Players step through everyday situations (the cab, the dinner, the commute, the wedding) and make choices that shape what happens next. The aim is awareness: recognising risky moments, questioning common myths, and knowing practical steps and verified helplines to turn to. It is designed to open up conversations and build community, with a planned space for people to share their own experiences once ethics approval is in place. Privacy comes first: nothing a player does leaves their device.",
      results: [
        ["4", "scenarios playable end to end"],
        ["0", "network requests beyond loading the app"],
        ["360 px", "phone width it is tested at"],
        ["7", "tasks in the user-test plan"]
      ],
      tech: ["JavaScript", "Vite", "GSAP", "SVG", "Playwright", "axe", "Lighthouse"]
    },
    {
      id: "insurance",
      title: "Insurance, explained by an agent",
      sub: "An advisory agent, damage assessment and pricing systems for insurance customers",
      when: "Mar 2025 – Dec 2025",
      where: "Ensuredit Technologies",
      team: "Industry work. Code and client data stay private.",
      desc: "Nine months at Ensuredit building products for insurance: an advisory agent that answers customers' questions and quotes live prices, a model that assesses car damage from photos, sales forecasts used by more than ten enterprise clients, and the pricing APIs that let a new client go live in under three weeks.",
      results: [
        ["87%", "accuracy for damage assessment from photos"],
        ["< 3 weeks", "to roll out to a new client"],
        ["10+", "enterprise clients using the forecasts and dashboards"],
        ["Live", "advisory agent with real-time quotes"]
      ],
      tech: ["Python", "Go", "LangGraph", "OpenAI API", "PyTorch", "GCP", "AWS S3", "ClickHouse"]
    }
  ],

  /* Newest first. */
  journey: [
    { y: "2026 – 27", t: "MS in Artificial Intelligence", o: "Plaksha University, Mohali" },
    { y: "Sep – Dec 2025", t: "ML & GenAI Engineering", o: "Ensuredit Technologies" },
    { y: "Mar – Aug 2025", t: "Machine Learning Intern", o: "Ensuredit Technologies" },
    { y: "2024", t: "BSc Mathematics", o: "The University of British Columbia" },
    { y: "2022 – 24", t: "Outreach Director", o: "Women in Data Science @ UBC" },
    { y: "2023", t: "Team lead, Data Science for Social Good × WiDS", o: "Soul Bite Food" },
    { y: "2023 – 24", t: "Student Fundraiser", o: "UBC Development and Alumni Engagement" },
    { y: "2022", t: "Data Analyst Intern", o: "Infarsight" }
  ],

  /* From the résumé. */
  skills: [
    ["Languages & data", "Python, Go, R, JavaScript, SQL, Pandas, NumPy, Spark"],
    ["Machine learning", "PyTorch, scikit-learn, LightGBM, XGBoost"],
    ["LLMs & agents", "LangGraph, CrewAI, MCP, OpenAI API, vLLM, Qdrant"],
    ["MLOps & web", "FastAPI, React, Docker, MLflow, DVC, GitHub Actions, AWS, GCP"]
  ]
};
