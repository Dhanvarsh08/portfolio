export const projects = [
  {
    slug: "rapf-thesis",
    tag: "thesis",
    title: "A Requirements-Aware Prompting Framework for LLM-Based Code Generation",
    role: "Lead Researcher · Master's Thesis",
    date: "2025 – 2026",
    summary:
      "An AI prompting framework grounded in formal requirements-engineering principles, evaluated across three LLMs to test whether requirements-aware prompts improve code quality and defect detection.",
    approach: [
      "Built a prompting framework using requirement quality attributes from ISO/IEC/IEEE 29148:2018, developed iteratively through a Design Science Research Methodology (DSRM).",
      "Ran controlled experiments across three LLMs — GPT-4o-mini, GPT-4.1, and Claude Sonnet 4.6 — using multiple benchmark datasets: HumanEval, MBPP Sanitized, the PURE Corpus, and a real-world specification (FarmBot SRS).",
      "Applied statistical methods including chi-square tests, one-way ANOVA, logistic regression, and point-biserial correlation to evaluate model behaviour across conditions.",
    ],
    findings: [
      "Requirements-aware prompting measurably influenced whether models generated code directly or instead flagged requirement defects before implementation.",
      "The results suggest prompt design grounded in requirements engineering can shift LLM behaviour toward better defect detection rather than just code output.",
    ],
    tools: ["Python", "Jupyter Notebook", "GPT-4o-mini", "GPT-4.1", "Claude Sonnet 4.6", "Statistical testing"],
  },
  {
    slug: "hri-language-robot",
    tag: "hri-study",
    title: "Using Humour and Non-Verbal Communication in a Portable Robot for Language Learning",
    role: "Co-Researcher & Designer (equal contribution)",
    date: "2026",
    summary:
      "A wrist-worn robot companion designed to make real-world Swedish language practice more engaging, studied through a controlled experiment on humour and non-verbal communication.",
    approach: [
      "Took the robot from sketches and low-fidelity prototypes through to a 3D-printed, servo-driven final prototype worn on the wrist.",
      "Designed eyes and antenna-like features to convey scanning, listening, and attention — deliberately avoiding a human or animal likeness.",
      "Conducted a 2×2 within-subjects study (humour × non-verbal communication) with 31 participants, using Wizard-of-Oz methodology to control the robot's head movement and AI-generated humorous dialogue (ElevenLabs).",
      "Measured outcomes across four constructs from the Godspeed Questionnaire (Likeability, Perceived Intelligence) and UES-SF (Focused Attention, Reward Factor), analysed with two-way repeated-measures ANOVA.",
    ],
    findings: [
      "Humour produced significant effects on focused attention, reward factor, and likeability (all p < .05).",
      "Non-verbal communication showed only moderate, non-significant trends.",
      "The combined condition scored highest across all constructs, with no significant interaction effect — humour and non-verbal cues appear to contribute additively rather than synergistically.",
    ],
    tools: ["Wizard-of-Oz prototyping", "ElevenLabs (TTS)", "Python (Pingouin, Pandas)", "3D printing", "Godspeed Questionnaire", "UES-SF"],
    paperHref: "/files/HRI_Language_Robot_Paper.pdf",
  },
  {
    slug: "spatial-splitting-segmentation",
    tag: "mini-project",
    title: "Benchmarking Spatial Splitting Strategies for Semantic Segmentation on Satellite Imagery",
    role: "Co-Researcher · Design of AI Systems",
    date: "2026",
    summary:
      "A benchmark of four spatial train/test splitting strategies for satellite-image segmentation, examining how each affects model generalisation to unseen geography.",
    approach: [
      "Trained a Convolutional Encoder–Decoder model for 6-class semantic segmentation (impervious surface, building, tree, vegetation, car, background) on the Potsdam GeoTIFF dataset.",
      "Compared Random, Checkerboard, Voronoi, and Hexagonal spatial splitting strategies under identical architecture and hyperparameters.",
      "Evaluated using training/validation accuracy and loss curves, final test accuracy, and per-class and mean F1 scores.",
    ],
    findings: [
      "Voronoi achieved the highest raw test accuracy (0.675) but inconsistent per-class F1 scores.",
      "Hexagonal splitting produced the most stable loss curves and the most balanced generalisation across classes.",
      "The results highlight a trade-off between raw accuracy and consistent, trustworthy generalisation in geospatial ML evaluation.",
    ],
    tools: ["Python", "TensorFlow / Keras", "rasterio", "NumPy", "Pandas", "Matplotlib"],
  },
];

export const experience = [
  {
    org: "Lindholmen Science Park",
    role: "Events, Communication, Analysis & Web Intern",
    date: "Sep 2023 – Mar 2024",
    location: "Gothenburg, Sweden",
    points: [
      "Analysed digital engagement data across web, newsletter, and social media channels to inform outreach strategy.",
      "Collaborated with innovation partners including AI Sweden and MobilityXLab.",
      "Maintained a Drupal-based platform supporting national innovation programmes.",
      "Helped coordinate cross-organisational events and workshops.",
    ],
  },
  {
    org: "Infosys",
    role: "Systems Engineer",
    date: "Jun 2018 – Jul 2019",
    location: "India",
    points: [
      "Built modular UI components for enterprise web platforms using Adobe Experience Manager, JavaScript, and Java.",
      "Worked within an Agile development environment supporting scalable content delivery.",
      "Supported production system maintenance, debugging, and feature delivery.",
    ],
  },
  {
    org: "Pop It Out",
    role: "Marketing and Operations Associate",
    date: "Jun 2020 – Jun 2021",
    location: "India",
    points: [
      "Supported marketing campaigns and digital content planning.",
      "Assisted with operational workflows and internal communication for a small business.",
    ],
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "R", "HTML", "CSS"],
  },
  {
    label: "AI / ML",
    items: ["LLM Prompting", "Prompt Engineering", "PyTorch", "TensorFlow / Keras", "scikit-learn", "Hugging Face", "Pandas", "NumPy", "Evaluation Design"],
  },
  {
    label: "Research",
    items: ["Requirements Engineering (ISO/IEC/IEEE 29148)", "Empirical Software Engineering", "Design Science Research", "Wizard-of-Oz Studies", "Human-Robot Interaction", "Statistical Analysis (ANOVA, χ², Logistic Regression)", "Qualitative Coding"],
  },
  {
    label: "Engineering",
    items: ["React", "Node.js", "REST APIs", "Git / GitHub", "Docker", "PostgreSQL", "Agile / Scrum", "Drupal", "Adobe Experience Manager"],
  },
  {
    label: "Tools & Practice",
    items: ["Figma", "Jupyter", "VS Code", "LaTeX", "Google Analytics", "Technical Writing", "Cross-functional Collaboration"],
  },
];

export const blogPosts: { slug: string; title: string; date: string; summary: string }[] = [];
