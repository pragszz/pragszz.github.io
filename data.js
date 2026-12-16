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

  /* About me, in my own words (from LinkedIn). [[...]] is highlighted. */
  about: [
    "I'm curious about [[intelligent systems, why models behave the way they do]], and what happens when you push them beyond the obvious. My interests span AI/ML, agentic systems, model evaluation and the occasional deep dive into an entirely unrelated problem.",
    "I enjoy experimenting, questioning assumptions and figuring things out, [[preferably by building something along the way]]. Also interested in climate tech, cities and the many ways [[technology can make a difference beyond a screen]]."
  ],
  quote: "Usually one question away from another rabbit hole!",

  /* Interests, each linked to the project that shows it. icon: agent | eval | city | people */
  interests: [
    { icon: "agent", t: "Agentic systems", d: "Why models behave the way they do, and keeping AI agents safe from what they read.", p: "caughtin4k" },
    { icon: "eval", t: "Model evaluation", d: "Pushing models beyond the obvious, and testing them the way they will really be used.", p: "sundance" },
    { icon: "city", t: "Climate tech & cities", d: "Technology that makes a difference beyond a screen, starting with street-level heat.", p: "physiheat" },
    { icon: "people", t: "People & community", d: "Technology that opens up conversations and builds awareness, such as women's safety in India.", p: "chaos" }
  ],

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
      desc: "AI assistants now read content written by strangers. Some of it lies, and some hides instructions meant for the AI. Caught in 4K is a trust layer that checks every item before an AI is allowed to use it. [[It flags items whose photos, text and details disagree, and blocks instructions hidden in page text or inside images.]] Only verified facts reach the assistant, while an AI attacker keeps rewriting attacks to test the defence. On 1,632 real fashion listings, [[it cut hijacked assistant runs from 33% to 0%]]. It started with shopping, [[extends to other domains such as PDFs and résumés]], and plugs into existing AI apps. The name is slang for being caught red-handed, with clear evidence.",
      results: [
        ["33% → 0%", "assistant runs hijacked, without and with Caught in 4K"],
        ["84–89%", "of attacks caught, on 1,632 real listings"],
        ["0.98", "AUROC, at best"],
        ["1.2%", "of honest listings wrongly blocked, when 1% of the catalogue is poisoned"]
      ],
      tech: ["Python", "LangGraph", "Qwen3-VL", "Prompt Guard 2", "Marqo", "RapidOCR", "vLLM", "MCP", "FastAPI", "React", "DVC", "MLflow"]
    },
    {
      id: "physiheat",
      title: "PhysiHeat",
      sub: "Deep-learning emulation of street-level heat stress that beats a published NeurIPS 2023 baseline",
      when: "Nov 2026 – now",
      where: "Deep Learning · Plaksha University",
      team: "Team of three",
      repo: "https://github.com/pragszz/physiheat",
      status: "Baseline beaten · Delhi in progress",
      desc: "Heat stress on a street depends on shade, walls and open sky, and the physics simulations that map it are slow. [[PhysiHeat learns to produce the same street-level heat maps in milliseconds]], at 1 m detail, so planners can compare many tree-planting layouts quickly. We first reproduced a published NeurIPS 2023 model as our baseline, then designed our own version of the architecture. With exactly the same inputs, and tested on neighbourhoods and heatwave days it never saw, [[our model cuts the baseline's error from 4.08 °C to 2.54 °C and wins in all 12 test hours]]. A physics-guided version brings the error down to 0.89 °C. Delhi comes next: its data and simulations are ready, and the tree-planting scenarios are in the works.",
      results: [
        ["38%", "lower error than the NeurIPS 2023 baseline, with the same inputs"],
        ["12 / 12", "test hours won, on unseen areas and heatwave days"],
        ["0.89 °C", "error of our physics-guided version (R² 0.995)"],
        ["33 ms", "per 500 m × 500 m map, at 1 m detail"]
      ],
      tech: ["Python", "PyTorch", "LightGBM", "SOLWEIG", "ERA5", "Google Earth Engine"]
    },
    {
      id: "sundance",
      title: "Sundance Film Festival",
      sub: "Predicting which Sundance films a streaming service should bid on, before audiences decide",
      when: "Nov 2026",
      where: "ML for Business Analytics · Plaksha University",
      team: "Team of three",
      repo: "https://github.com/pragszz/sundance-acquisitions",
      desc: "Every January about 80 films premiere at Sundance. A streaming service can seriously bid on about ten, and has to choose before anyone has seen them. The usual shortcut is to back the famous director. We built two models, one to find audience hits and one to find critical acclaim, using only what is known on the day the festival opens. Tested the way a buyer would face it, each year ranked blind using only earlier festivals, [[both models beat the famous-director rule in all six test years]]. [[No single list wins both goals]], so splitting the bids, seven for audience and three for acclaim, is a good guide.",
      results: [
        ["70%", "of the audience gap closed, against 44% for director fame"],
        ["6 / 6", "test years in which each model beat director fame"],
        ["47%", "of the acclaim gap closed, where director fame scores −27%"],
        ["841", "films from nine festivals matched to IMDb"]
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
      team: "Team project",
      repo: "https://github.com/neeti-kurulkar/choose-your-chaos",
      live: "https://neeti-kurulkar.github.io/choose-your-chaos/",
      desc: "Choose Your Chaos is an interactive comic game about everyday safety for women in India. Players step through four familiar situations (the cab, the dinner, the commute, the wedding), and each choice shapes what happens next. [[The aim is awareness:]] recognising risky moments, questioning common myths, and knowing practical steps. A calm 'On a serious note' page lists helplines, each checked against its source. [[It is designed to open up conversations and build community]], with a planned space for people to share their own experiences once ethics approval is in place, and a careful plan for how those stories would be handled. Privacy comes first: no cookies, no analytics, and nothing a player does leaves their device.",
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
      sub: "An advisory agent, damage assessment, forecasting and pricing systems for car insurance",
      when: "Mar 2025 – Dec 2025",
      where: "Ensuredit Technologies",
      team: "Industry work. Code and client data stay private.",
      desc: "Nine months at Ensuredit building products for car insurance: [[an advisory agent that answers customers' questions and recommends policies with live quotes]], a service that assesses car damage from customers' photos, sales forecasts and dashboards for more than ten enterprise clients, a pipeline that predicts vehicle prices, and [[pricing APIs that let a new client go live in under three weeks]].",
      results: [
        ["87%", "accuracy for damage assessment from photos"],
        ["< 3 weeks", "to roll out to a new client"],
        ["10+", "enterprise clients using the forecasts and dashboards"],
        ["Live", "advisory agent with real-time quotes"]
      ],
      tech: ["Python", "Go", "LangGraph", "OpenAI API", "PyTorch", "GCP", "AWS S3", "ClickHouse"]
    }
  ],

  /* Experience timeline. Dates are decimal years (2025.17 = March 2025).
     lane: study | work | community. row: which line within the lane. */
  journey: [
    { lane: "study", row: 0, from: 2022, to: 2024.42, open: true, y: "Until May 2024", t: "BSc Mathematics", o: "The University of British Columbia, Vancouver",
      d: "Mathematics degree in Vancouver, alongside leading outreach for Women in Data Science and fundraising for the university." },
    { lane: "study", row: 0, from: 2026.5, to: 2027.5, y: "2026 – 2027", t: "MS in Artificial Intelligence", o: "Plaksha University, Mohali",
      d: "Graduate study in AI. Current projects: Caught in 4K, PhysiHeat, Sundance Film Festival and Choose Your Chaos." },
    { lane: "work", row: 0, from: 2022.33, to: 2022.67, y: "May – Aug 2022", t: "Data Analyst Intern", o: "Infarsight",
      d: "Analysed refund data, defined KPIs with the business team, and built a dashboard of the refund workflow." },
    { lane: "work", row: 0, from: 2025.17, to: 2025.67, y: "Mar – Aug 2025", t: "Machine Learning Intern", o: "Ensuredit Technologies", k: "87%", kl: "accuracy assessing car damage from photos",
      d: "Built a service that assesses car damage from customers' photos, and delivered sales forecasts and dashboards for more than ten enterprise clients." },
    { lane: "work", row: 1, from: 2025.67, to: 2026, y: "Sep – Dec 2025", t: "ML & GenAI Engineering", o: "Ensuredit Technologies", k: "< 3 weeks", kl: "for a new client to go live",
      d: "Built an insurance advisory agent that answers customers' questions and recommends policies with live quotes, pricing APIs for client apps, and a pipeline that predicts vehicle prices." },
    { lane: "community", row: 0, from: 2022.67, to: 2024.42, y: "Sep 2022 – May 2024", t: "Outreach Director", o: "Women in Data Science @ UBC",
      d: "Hosted panel events and beginner-friendly data science workshops at youCode, WiDS UBC's annual hackathon." },
    { lane: "community", row: 1, from: 2023, to: 2024.42, y: "Jan 2023 – May 2024", t: "Student Fundraiser", o: "UBC Development and Alumni Engagement", k: "$20,000+", kl: "raised in 8 months",
      d: "Led fundraising and alumni outreach for key university initiatives." },
    { lane: "community", row: 2, from: 2023.33, to: 2023.42, y: "May 2023", t: "Team lead, Soul Bite Food", o: "DSSG × WiDS @ UBC", k: "+15%", kl: "sales, after decisions our analysis informed",
      d: "Led a team of data and business consultants on brand visibility, market entry and operations, with a demand forecast and trend visuals." },
    { lane: "community", row: 0, from: 2026.67, to: 2027.5, open2: true, y: "Sep 2026 – now", t: "Engagement Committee", o: "Plaksha University",
      d: "Plan and run engagement activities for the MS in AI cohort." }
  ],

  /* From the résumé. */
  skills: [
    ["Languages & data", "Python, Go, R, JavaScript, SQL, Pandas, NumPy, Spark"],
    ["Machine learning", "PyTorch, scikit-learn, LightGBM, XGBoost"],
    ["LLMs & agents", "LangGraph, CrewAI, MCP, OpenAI API, vLLM, Qdrant"],
    ["MLOps & web", "FastAPI, React, Docker, MLflow, DVC, GitHub Actions, AWS, GCP"]
  ]
};
