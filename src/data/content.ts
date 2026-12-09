// ─────────────────────────────────────────────────────────────
// Single source of truth for all site content.
// Edit this file to update copy, metrics, links and case studies.
// Grounded in: Extended CV BM.pdf + My works.pdf + owner-supplied brief.
// ─────────────────────────────────────────────────────────────

// Base URL prefix so assets work when the site is hosted under a sub-path
// (e.g. GitHub Pages). Always ends with "/".
const B = import.meta.env.BASE_URL;

export const identity = {
  name: "Bratati Mukherjee",
  roleLine: "Operations · AI Operations · Process Excellence",
  subRole: "Content & Workflow Management",
  headline: ["Building better systems.", "Making intelligence work."],
  intro:
    "I work at the intersection of content, process and AI — turning messy, high-volume work into structured systems that hold up under pressure. Eight years across editorial production, instructional design, team leadership and AI data operations.",
  email: "mailme.bratati94@gmail.com",
  phone: "+91 98303 22958",
  phoneHref: "tel:+919830322958",
  linkedin: "https://www.linkedin.com/in/bratati-mukherjee-787ab018b",
  cvPath: `${B}cv/Bratati-Mukherjee-CV.pdf`,
  photo: `${B}assets/bratati.png`,
  closing:
    "If you're building content systems, AI data programs or operations that need both creative judgement and structural discipline — let's talk.",
};

export const heroStats = [
  { value: "8+", label: "years across content, operations & AI" },
  { value: "25+", label: "AI workflows authored, reviewed & verified" },
  { value: "4/5", label: "average quality score at benchmark volume" },
  { value: "50+", label: "scripts/month production scale achieved" },
];

// ── Journey ──────────────────────────────────────────────────
export type Phase = {
  n: string;
  years: string;
  title: string;
  org: string;
  theme: string;
  points: string[];
  skills: string[];
  accent: "sage" | "slate" | "violet" | "lime";
};

export const journey: Phase[] = [
  {
    n: "01",
    years: "2014 — 2018",
    title: "Foundation & Storytelling Roots",
    org: "B.A. Journalism & Mass Communication",
    theme: "Where the instincts were built",
    points: [
      "Fundamentals of media, storytelling and audience psychology",
      "Research and writing discipline",
      "First exposure to narrative structure and content ethics",
    ],
    skills: ["Research", "Narrative structure", "Media ethics"],
    accent: "slate",
  },
  {
    n: "02",
    years: "2018 — 2022",
    title: "Research & Academic Writing",
    org: "Academic Content Creator · Freelance & Organisations",
    theme: "Precision at volume",
    points: [
      "Wrote assessments, dissertations and academic modules across subjects",
      "Worked with global students on assignment briefs, improving clarity and structure",
      "Helped 50+ students improve academic submissions and dissertation quality",
    ],
    skills: ["Research precision", "Academic formatting", "Instructional alignment", "Analytical writing"],
    accent: "violet",
  },
  {
    n: "03",
    years: "2022 — 2023",
    title: "EdTech Content & Visual Learning",
    org: "Creative Content Writer · Lead School",
    theme: "Learning how people learn",
    points: [
      "Created storyboards and age-appropriate scripts",
      "Learned instructional design principles hands-on",
      "Simplified complex topics into visual, scriptable learning",
    ],
    skills: ["Instructional design", "Visual storytelling", "Articulate Storyline 360", "EdTech scripting"],
    accent: "sage",
  },
  {
    n: "04",
    years: "2023 — 2024",
    title: "Genre Specialisation & Script Volume",
    org: "Sr. Script Writer · NB Media Productions",
    theme: "Craft meets throughput",
    points: [
      "Delivered 100+ scripts in the true crime genre",
      "Adapted tone for YouTube audiences, balancing fact and emotion",
      "Improved click-through rates through compelling hooks",
    ],
    skills: ["Long-form scripting", "Audience retention", "TubeBuddy", "YouTube Studio"],
    accent: "slate",
  },
  {
    n: "05",
    years: "Jun — Dec 2024",
    title: "Editorial & Leadership Evolution",
    org: "Team Lead · NB Media Productions",
    theme: "From doing the work to designing it",
    points: [
      "Led 8+ writers; reviewed scripts for quality and brand voice",
      "Optimised editorial workflows and review cycles",
      "Built training feedback systems and mentored junior writers",
    ],
    skills: ["People management", "Editorial QA", "Feedback systems", "Trello"],
    accent: "violet",
  },
  {
    n: "06",
    years: "Jan — Aug 2025",
    title: "Strategic Production Leadership",
    org: "Head of Production · YouTuber Labs",
    theme: "Systems that scale beyond one team",
    points: [
      "Oversaw end-to-end production across 3+ content verticals",
      "Scaled production to 50+ scripts per month",
      "Created training modules adopted org-wide; built review frameworks and onboarding systems",
    ],
    skills: ["Multi-channel production", "Mentorship", "Onboarding systems", "YouTube strategy"],
    accent: "sage",
  },
  {
    n: "07",
    years: "2025 — Present",
    title: "AI Data Operations",
    org: "AI Content Expert · Large-scale AI data programs",
    theme: "Where content discipline meets machine intelligence",
    points: [
      "Authored, reviewed and verified large-scale datasets across 25+ AI workflows supporting model training for customer-facing AI experiences, including Alexa, Ring and Nova",
      "Performed quality analysis across 10+ workflows; maintained a 4/5 average quality score at benchmark productivity",
      "Designed and refined prompts, annotations and structured datasets; collaborated with language engineers to resolve quality issues",
    ],
    skills: ["LLM evaluation", "Prompt design", "JSON", "SuperAnnotate", "SOP governance"],
    accent: "lime",
  },
];

// ── Expertise ────────────────────────────────────────────────
export type ExpertiseArea = {
  id: string;
  title: string;
  stance: string;
  skills: string[];
  proof: string;
  accent: "sage" | "slate" | "violet" | "lime";
};

export const expertise: ExpertiseArea[] = [
  {
    id: "content",
    title: "Content & Knowledge Management",
    stance: "Content is a system, not a stream of deliverables.",
    skills: [
      "Content strategy",
      "Content production",
      "Content architecture",
      "Knowledge management",
      "Content quality",
      "Editorial workflows",
      "Instructional design",
    ],
    proof: "100+ true crime scripts · org-wide training modules · certified instructional design specialist",
    accent: "violet",
  },
  {
    id: "process",
    title: "Process & Operations Management",
    stance: "Good processes make quality the default, not the exception.",
    skills: [
      "Workflow design",
      "Process optimisation",
      "SOP governance",
      "Operational excellence",
      "Process documentation",
      "Performance analysis",
      "Stakeholder management",
    ],
    proof: "Editorial workflows optimised · review frameworks built · production scaled to 50+ scripts/month",
    accent: "sage",
  },
  {
    id: "ai",
    title: "AI Operations",
    stance: "Model quality is downstream of data discipline.",
    skills: [
      "AI data operations",
      "LLM evaluation",
      "Prompt engineering",
      "Data annotation & validation",
      "AI response quality",
      "Dataset verification",
      "AI workflow optimisation",
    ],
    proof: "25+ AI workflows · 4/5 average quality score · Alexa, Ring & Nova training data",
    accent: "lime",
  },
  {
    id: "leadership",
    title: "Leadership & Program Execution",
    stance: "Teams deliver when the system around them is designed to help.",
    skills: [
      "Cross-functional collaboration",
      "Team enablement",
      "Training & onboarding",
      "Project coordination",
      "Risk & issue resolution",
      "Continuous improvement",
    ],
    proof: "8+ writers led · 5-day onboarding program · leadership development curriculum designed",
    accent: "slate",
  },
];

// ── Case studies ─────────────────────────────────────────────
export type CaseStudy = {
  id: string;
  category: string;
  title: string;
  constraint: string;
  org: string;
  period: string;
  role: string;
  context: string;
  objectives: string[];
  approach: { step: string; detail: string }[];
  tools: string[];
  outcomes: { value: string; label: string }[];
  learnings: string;
  accent: "sage" | "slate" | "violet" | "lime";
};

export const caseStudies: CaseStudy[] = [
  {
    id: "ai-data",
    category: "AI Data Operations",
    title: "Training data at scale for consumer AI",
    constraint:
      "Customer-facing AI assistants are only as good as the data behind them — and the data pipeline ran at high volume, under strict quality standards.",
    org: "AI data program (Alexa, Ring & Nova experiences)",
    period: "2025 — Present",
    role: "AI Content Expert — authoring, reviewing and verifying training datasets",
    context:
      "Large-scale AI data operations supporting model training for customer-facing AI experiences. The work demanded simultaneous speed and precision: high productivity benchmarks, strict SOP adherence and measurable response quality.",
    objectives: [
      "Author, review and verify large-scale datasets across 25+ AI workflows",
      "Improve AI response precision, factual accuracy and user relevance",
      "Maintain consistency across large-scale, multi-workflow data operations",
    ],
    approach: [
      {
        step: "Author & annotate",
        detail:
          "Created and refined prompts, annotations and structured datasets in JSON across annotation platforms, following workflow-specific conventions.",
      },
      {
        step: "Verify against SOP",
        detail:
          "Checked every deliverable against Standard Operating Procedures and quality guidelines before it moved downstream.",
      },
      {
        step: "Analyse quality signals",
        detail:
          "Performed quality analysis across 10+ workflows — identifying data inconsistencies and evaluating accuracy, reasoning quality and adherence to standards.",
      },
      {
        step: "Close the loop",
        detail:
          "Collaborated with language engineers and cross-functional stakeholders to validate outputs, resolve quality issues and recommend process refinements that improved execution efficiency.",
      },
    ],
    tools: ["JSON", "SuperAnnotate", "Annotation Portal", "Demo Scripter", "QuickSuite"],
    outcomes: [
      { value: "25+", label: "AI workflows authored, reviewed & verified" },
      { value: "4/5", label: "average quality score at productivity benchmarks" },
      { value: "10+", label: "workflows covered by quality analysis" },
    ],
    learnings:
      "Quality in AI data work isn't a final inspection — it's a property of the workflow. The biggest gains came from spotting recurring gap patterns and fixing the process, not just the datapoint.",
    accent: "lime",
  },
  {
    id: "quality",
    category: "Quality Improvement",
    title: "Turning quality signals into process fixes",
    constraint:
      "Individual QA catches errors once. Only process change stops them from coming back.",
    org: "AI data program",
    period: "2025 — Present",
    role: "Quality analysis & continuous improvement across workflows",
    context:
      "Across 10+ AI data workflows, errors surfaced in review were often symptoms of deeper issues: ambiguous conventions, edge cases SOPs didn't cover, or inconsistent interpretation between annotators.",
    objectives: [
      "Identify recurring quality gaps rather than one-off errors",
      "Protect reasoning quality and factual accuracy at volume",
      "Recommend refinements that improve execution efficiency for everyone",
    ],
    approach: [
      {
        step: "Pattern-spot",
        detail: "Tracked where errors clustered — by workflow, by convention, by edge case — instead of treating each as isolated.",
      },
      {
        step: "Root-cause",
        detail: "Separated annotator slips from systemic ambiguity: if multiple people made the same mistake, the instruction was the problem.",
      },
      {
        step: "Recommend & standardise",
        detail: "Proposed process refinements and clarified conventions, feeding them back through stakeholders into the operating procedure.",
      },
    ],
    tools: ["Quality rubrics", "SOPs", "Annotation platforms", "Stakeholder reviews"],
    outcomes: [
      { value: "10+", label: "workflows analysed for systemic quality gaps" },
      { value: "4/5", label: "quality score sustained while meeting volume" },
    ],
    learnings:
      "The fastest way to raise a team's quality score is to make the right behaviour the easiest one — clearer conventions beat more inspection.",
    accent: "sage",
  },
  {
    id: "scale",
    category: "Content Operations",
    title: "Scaling production across 3+ verticals",
    constraint:
      "Growing output usually breaks quality. The job was to scale both at once.",
    org: "YouTuber Labs",
    period: "Jan — Aug 2025",
    role: "Head of Production — end-to-end ownership across verticals",
    context:
      "Multi-channel YouTube production with different formats, tones and teams per vertical. Output needed to grow without editorial quality or team cohesion slipping.",
    objectives: [
      "Own end-to-end production across 3+ content verticals",
      "Scale monthly script output sustainably",
      "Standardise quality review and onboarding so growth didn't dilute the content DNA",
    ],
    approach: [
      {
        step: "Map the pipeline",
        detail: "Broke production into stages with owners, handoffs and review gates, so bottlenecks were visible instead of felt.",
      },
      {
        step: "Build review frameworks",
        detail: "Created content review frameworks that made quality criteria explicit and repeatable across verticals.",
      },
      {
        step: "Systematise onboarding",
        detail: "Built onboarding systems and training modules that were adopted org-wide — new writers ramped on the system, not on tribal knowledge.",
      },
      {
        step: "Enable performance",
        detail: "Mentored leads and writers, pairing performance data with structured feedback.",
      },
    ],
    tools: ["Notion", "Trello", "YouTube Studio", "TubeBuddy", "Google Workspace"],
    outcomes: [
      { value: "50+", label: "scripts per month at scaled output" },
      { value: "3+", label: "verticals under end-to-end production ownership" },
      { value: "org-wide", label: "adoption of training modules" },
    ],
    learnings:
      "Scale is an architecture problem. Once reviews, onboarding and handoffs were systematised, volume stopped being a trade-off against quality.",
    accent: "slate",
  },
  {
    id: "editorial",
    category: "Process Optimisation",
    title: "Rebuilding the editorial review cycle",
    constraint:
      "A growing writing team, a high-volume true crime channel, and a review process that didn't scale with either.",
    org: "NB Media Productions",
    period: "Jun — Dec 2024",
    role: "Team Lead — editorial quality, workflows and writer development",
    context:
      "Leading 8+ writers producing long-form true crime scripts for YouTube. Review cycles were a bottleneck: feedback was inconsistent, and quality depended on who reviewed what.",
    objectives: [
      "Optimise the editorial workflow from draft to publish-ready script",
      "Make feedback systematic rather than reviewer-dependent",
      "Keep scripts aligned with brand voice at volume",
    ],
    approach: [
      {
        step: "Standardise the review",
        detail: "Defined what a review checks — structure, pacing, hooks, factual balance, voice — so every script got the same scrutiny.",
      },
      {
        step: "Build feedback systems",
        detail: "Developed training feedback loops: recurring issues became teaching moments and workshop topics, not repeated corrections.",
      },
      {
        step: "Run focused workshops",
        detail: "Script-writing and hook workshops sharpened narrative pacing and front-loaded engagement in the first 30 seconds.",
      },
      {
        step: "Mentor deliberately",
        detail: "Paired junior writers with structured growth paths; monthly catch-up calls kept trust and communication high in a high-pressure environment.",
      },
    ],
    tools: ["Trello", "TubeBuddy", "Google Workspace", "Review rubrics"],
    outcomes: [
      { value: "8+", label: "writers led and mentored" },
      { value: "100+", label: "true crime scripts delivered in prior IC role" },
      { value: "better", label: "retention & engagement from workshop-driven script changes" },
    ],
    learnings:
      "Feedback scales when it's a system: once recurring notes became workshops and checklists, review time dropped and script quality stopped depending on who was reviewing.",
    accent: "violet",
  },
  {
    id: "training",
    category: "Training & Knowledge Management",
    title: "Onboarding and leadership systems that stick",
    constraint:
      "New writers took too long to become productive — and new leads were promoted for craft, not coaching.",
    org: "NB Media Productions / YouTuber Labs",
    period: "2024 — 2025",
    role: "Designer and facilitator of onboarding, training and leadership programs",
    context:
      "Fast-growing content teams kept hitting the same two gaps: new writers ramped slowly, and newly promoted creative leads lacked structured support for coaching, mentoring and emotional leadership.",
    objectives: [
      "Accelerate new-writer ramp while aligning them to the channel's content DNA",
      "Equip newly promoted leads with coaching and mentoring skills",
      "Close managerial competency gaps with a repeatable curriculum",
    ],
    approach: [
      {
        step: "5-day writer onboarding",
        detail:
          "Combined video deconstruction, strategic hook analysis and real-world application so trainees learned by doing, not by reading.",
      },
      {
        step: "4-part creative-lead program",
        detail:
          "Hands-on activities, structured reflection and feedback tracking to build coaching, content mentoring and emotional leadership skills.",
      },
      {
        step: "Modular leadership curriculum",
        detail:
          "Video-based microlearning with real-world application and progress tracking across communication, time management and decision-making — built on instructional design models.",
      },
    ],
    tools: ["Instructional design models", "Articulate Storyline 360", "Video microlearning", "Feedback trackers"],
    outcomes: [
      { value: "5-day", label: "onboarding program accelerating writer ramp-up" },
      { value: "4-part", label: "program for newly promoted creative leads" },
      { value: "steadier", label: "content output and stronger team dynamics" },
    ],
    learnings:
      "Training works when it mirrors the real workflow. Deconstructing actual videos and tracking real feedback beat any slide deck — people learn systems by operating them.",
    accent: "sage",
  },
];

// ── Workflow explorer ────────────────────────────────────────
export type WorkflowStage = {
  id: string;
  name: string;
  purpose: string;
  whatIDo: string;
  failureMode: string;
};

export const workflowStages: WorkflowStage[] = [
  {
    id: "input",
    name: "Input",
    purpose: "Understand the brief, the dataset, the conventions — before touching anything.",
    whatIDo: "Read SOPs and workflow guidelines closely; clarify ambiguity with stakeholders up front instead of guessing downstream.",
    failureMode: "Skipping this stage turns every later stage into rework.",
  },
  {
    id: "processing",
    name: "Processing",
    purpose: "Do the core work — authoring, annotating, structuring.",
    whatIDo: "Create prompts, annotations and structured datasets (or scripts and content) following the conventions exactly, flagging edge cases as they appear.",
    failureMode: "Volume pressure tempts shortcuts; conventions exist precisely for the cases where they're inconvenient.",
  },
  {
    id: "validation",
    name: "Validation",
    purpose: "Check my own work against the standard before anyone else has to.",
    whatIDo: "Self-review against SOP and quality guidelines — structure, accuracy, formatting, reasoning quality.",
    failureMode: "Treating QA as someone else's job doubles the cost of every error.",
  },
  {
    id: "quality",
    name: "Quality Check",
    purpose: "Independent review catches what self-review can't.",
    whatIDo: "Peer and QA review with explicit rubrics; as a lead, I built the frameworks that made these checks consistent across reviewers.",
    failureMode: "Reviewer-dependent quality — the fix is a rubric, not a better reviewer.",
  },
  {
    id: "output",
    name: "Output",
    purpose: "Ship work that meets the benchmark — on time, at volume.",
    whatIDo: "Deliver against productivity benchmarks while holding a 4/5 average quality score.",
    failureMode: "Output that ships late is a process problem; output that ships broken is a validation problem. Diagnose accordingly.",
  },
  {
    id: "feedback",
    name: "Feedback",
    purpose: "Route what was learned back into the process.",
    whatIDo: "Track recurring gaps, root-cause them, and recommend refinements — turning individual errors into systemic fixes.",
    failureMode: "A feedback stage that doesn't change the Input stage is just a complaints box.",
  },
];

// ── How I think ──────────────────────────────────────────────
export type ThinkStep = {
  name: string;
  question: string;
  inPractice: string;
};

export const thinkSteps: ThinkStep[] = [
  {
    name: "Observe",
    question: "What is actually happening — not what the process doc says should happen?",
    inPractice: "Watching where scripts stalled in review revealed the bottleneck was feedback inconsistency, not writer speed.",
  },
  {
    name: "Understand",
    question: "Whose problem is this, and what does 'good' look like to them?",
    inPractice: "Quality means different things to a language engineer, a channel owner and a new writer. Alignment comes first.",
  },
  {
    name: "Analyze",
    question: "Is this a one-off error or a recurring pattern?",
    inPractice: "In AI data QA, if several annotators make the same mistake, the instruction is the defect — not the people.",
  },
  {
    name: "Structure",
    question: "What's the smallest system that makes the right behaviour the default?",
    inPractice: "Rubrics, checklists, onboarding modules, SOP clarifications — structure that works when nobody is watching.",
  },
  {
    name: "Implement",
    question: "Who needs to adopt this, and what makes adoption easy?",
    inPractice: "Training modules were built around real work — video deconstruction, live feedback — so adoption wasn't an extra task.",
  },
  {
    name: "Evaluate",
    question: "Did the numbers move — and did they move for the reason we think?",
    inPractice: "Quality scores, turnaround, retention: measured against the baseline, with attribution kept honest.",
  },
  {
    name: "Improve",
    question: "What did this cycle teach the next one?",
    inPractice: "Every recurring gap becomes a refinement recommendation. The process that exists today should be embarrassed by next quarter's.",
  },
];

// ── Tools ────────────────────────────────────────────────────
export const toolGroups = [
  {
    title: "AI & Data Operations",
    tools: ["JSON", "SuperAnnotate", "Annotation Portal", "Demo Scripter", "QuickSuite", "ChatGPT", "Perplexity"],
    accent: "lime" as const,
  },
  {
    title: "Workflow & Program Management",
    tools: ["Notion", "Trello", "Keka", "SharePoint"],
    accent: "sage" as const,
  },
  {
    title: "Content & Learning Design",
    tools: ["Articulate Storyline 360", "Canva", "YouTube Studio", "TubeBuddy"],
    accent: "violet" as const,
  },
  {
    title: "Productivity Platforms",
    tools: ["Google Workspace", "Microsoft Office / M365"],
    accent: "slate" as const,
  },
];

// ── Experience (concise) ─────────────────────────────────────
export const experience = [
  {
    role: "AI Content Expert",
    org: "Large-scale AI data program (Alexa, Ring & Nova)",
    period: "2025 — Present",
    summary:
      "Training-data authoring, review and verification across 25+ AI workflows; quality analysis; prompt and annotation design; SOP-governed delivery at a 4/5 average quality score.",
  },
  {
    role: "Head of Production",
    org: "YouTuber Labs",
    period: "Jan 2025 — Aug 2025",
    summary:
      "End-to-end production across 3+ verticals; scaled to 50+ scripts/month; built review frameworks, onboarding systems and org-wide training modules.",
  },
  {
    role: "Team Lead",
    org: "NB Media Productions",
    period: "Jun 2024 — Dec 2024",
    summary:
      "Led 8+ writers; optimised editorial workflows; developed training feedback systems; mentored junior writers on quality and brand voice.",
  },
  {
    role: "Sr. Script Writer",
    org: "NB Media Productions",
    period: "Apr 2023 — May 2024",
    summary:
      "Delivered 100+ true crime scripts for YouTube; improved CTR through hook craft; balanced factual accuracy with narrative tension.",
  },
  {
    role: "Creative Content Writer",
    org: "Lead School",
    period: "Feb 2022 — Feb 2023",
    summary:
      "Storyboards and age-appropriate scripts for EdTech; instructional design principles; Articulate Storyline 360.",
  },
  {
    role: "Academic Content Creator",
    org: "Freelance & Organisations",
    period: "Jul 2018 — Jan 2022",
    summary:
      "Assessments, dissertations and academic modules; helped 50+ students improve submissions and dissertation quality.",
  },
];

export const education = {
  degree: "B.A. in Journalism & Mass Communication",
  period: "2014 — 2018",
};

// ── Content portfolio ────────────────────────────────────────
export const scripts = [
  {
    title: "Script Sample 1",
    desc: "Long-form true crime script — hook craft, pacing and factual balance.",
    href: "https://docs.google.com/document/d/1FUaezLzuCk8jaoWNW0bpm9mW-lNB_qyE/edit?usp=drive_link",
  },
  {
    title: "Script Sample 2",
    desc: "Narrative structure and tension management for YouTube retention.",
    href: "https://docs.google.com/document/d/1VSI40vJ5UhMTvrX_6X7FDEZYnR8etAdF/edit?usp=drive_link",
  },
  {
    title: "Script Sample 3",
    desc: "Emotional storytelling layered over documented fact.",
    href: "https://docs.google.com/document/d/1fHUs7k5BhnTudGA1GNmrEXqRmHI65uEu/edit?usp=drive_link",
  },
];

export const videos = [
  {
    title: "Killer Willingly Confesses To 15-Year-Old Murder Out Of Regret",
    thumb: `${B}assets/video-confession.png`,
    href: "https://youtu.be/hnshU78ybjs",
    note: "Published · Real Crime Psychology",
  },
  {
    title: "When A Killer Thinks He's Smarter Than The Detectives",
    thumb: `${B}assets/video-smarter.png`,
    href: "https://youtu.be/APNVIY1_NhM",
    note: "900K+ views",
  },
  {
    title: "When Detective Realizes Teen Killed Family For Fame",
    thumb: `${B}assets/video-fame.png`,
    href: null,
    note: "1.7M+ views",
  },
];

export const trainingPrograms = [
  {
    title: "Leadership Development Program",
    desc: "Modular program built on instructional design models — video-based microlearning, real-world application and feedback-driven progress tracking across communication, time management and decision-making.",
    href: "https://docs.google.com/spreadsheets/d/1gNfasHNG3u3JYAKHC8hBzzNTsrSETEvc/edit?usp=drive_link",
  },
  {
    title: "5-Day Writer Onboarding",
    desc: "Video deconstruction, strategic hook analysis and real-world application — accelerating learning curves while aligning trainees with the channel's content DNA.",
    href: "https://docs.google.com/spreadsheets/d/12BIwtI_XfqLEsZN9m1mXI3nbjQFyKz1q/edit?usp=drive_link",
  },
  {
    title: "Creative Leads Training",
    desc: "Four-part onboarding for newly promoted leads — hands-on activities, structured reflection and feedback tracking for coaching, mentoring and emotional leadership.",
    href: "https://docs.google.com/spreadsheets/d/1veigEkQehevDKkoEjGKTfCGTlKSsgKQv/edit?gid=1449968051#gid=1449968051",
  },
];

export const workshops = [
  {
    title: "Workshop on Script Writing",
    impact: [
      "Sharpened narrative pacing and consistency across scripts",
      "Improved the team's command of tone, tension and structure in long-form storytelling",
      "Scripts performed measurably better on retention and engagement",
    ],
    href: "https://drive.google.com/file/d/1H6XrS2QI6f4i1aB59N3_h5EU_3BLhd0z/view?usp=drive_link",
  },
  {
    title: "Workshop on Hooks",
    impact: [
      "Dramatically improved viewer retention and click-through by focusing on the first 30 seconds",
      "Writers learned to layer hooks throughout scripts, not just intros",
      "Strengthened emotional storytelling and suspense building",
    ],
    href: "https://drive.google.com/file/d/1aaj5qf4v_I_ko9UJw3w8G2RsI6HiE7Tp/view?usp=drive_link",
  },
  {
    title: "Monthly Catch-Up Calls",
    impact: [
      "Reinforced team culture and mental well-being",
      "Improved communication and trust across the team",
      "Created a safe space supporting creative output under production pressure",
    ],
    href: null,
  },
];

export const creativeWriting = [
  {
    title: "Original Stories",
    desc: "A collection spanning three generations of women, interconnected lives moving through the five stages of grief, the quiet complexity of female friendship — ending on a gentle horror-comedy about a misunderstood ghost who finds connection through unexpected friendship.",
  },
  {
    title: "Poems",
    desc: "30+ poems on identity, human connection, grief, emotional memory and everyday relationships — lyrical minimalism with layered subtext, built for print, digital publication or visual storytelling.",
  },
  {
    title: "Shayaris",
    desc: "Concise verses in Hindi and Urdu-inspired expression — longing, resilience, silence and fleeting joy. Contemporary moods in traditional cadence, designed for digital and spoken-word formats.",
  },
];

// ── Certifications & awards ──────────────────────────────────
export const recognitions = [
  {
    type: "Certification",
    title: "Certified Instructional Design Specialist (CIDS)",
    issuer: "Henry Harvin Education",
    year: "2023",
    img: `${B}assets/cert-instructional-design-cids.jpg`,
  },
  {
    type: "Certification",
    title: "Certified Digital Content Writer (CDCW)",
    issuer: "Henry Harvin Education",
    year: "2023",
    img: `${B}assets/cert-digital-content-writer-cdcw.jpg`,
  },
  {
    type: "Award",
    title: "Leadership Excellence Award — Writing",
    issuer: "NB Media · Year End Awards",
    year: "2024",
    img: `${B}assets/award-leadership-excellence-2024.jpg`,
  },
  {
    type: "Award",
    title: "Debut Excellence Award",
    issuer: "NB Media",
    year: "2023",
    img: `${B}assets/award-debut-excellence-2023.png`,
  },
  {
    type: "Award",
    title: "Cult Critic Movie Awards — 'Chronicle of the Street'",
    issuer: "Cult Critic Film Magazine · Directed by Bratati Mukherjee",
    year: "—",
    img: `${B}assets/award-cult-critic-chronicle.jpg`,
  },
];

// ── Dashboard ────────────────────────────────────────────────
export const dashboard = [
  { value: 25, suffix: "+", label: "AI workflows authored, reviewed & verified", context: "AI data operations · 2025 —" },
  { value: 50, suffix: "+", label: "scripts per month at peak production scale", context: "Head of Production · YouTuber Labs" },
  { value: 4, suffix: "/5", label: "average quality score at benchmark volume", context: "AI data operations" },
  { value: 100, suffix: "+", label: "true crime scripts delivered", context: "Sr. Script Writer · NB Media" },
  { value: 10, suffix: "+", label: "workflows covered by quality analysis", context: "AI data operations" },
  { value: 50, suffix: "+", label: "students helped to better academic outcomes", context: "Academic writing · 2018 — 2022" },
];

export const navLinks = [
  { id: "journey", label: "Journey" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Case Studies" },
  { id: "thinking", label: "How I Think" },
  { id: "archive", label: "Content" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
