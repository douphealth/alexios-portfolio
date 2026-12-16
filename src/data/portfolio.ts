export const CONTACT_EMAIL = "papalexios@gmail.com";
export const GITHUB_URL = "https://github.com/douphealth";
export const mailto = (subject: string, body = "") =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export type Category =
  "Search & publishing" | "AI products" | "Operations" | "Decision tools" | "Creative tools";

export type Project = {
  name: string;
  url?: string;
  repo?: string;
  category: Category;
  blurb: string;
  caseStudy?: string;
  flagship?: boolean;
  discipline?: string;
  cover?: { src: string; alt: string };
};

export const recentProjects: Project[] = [
  {
    name: "Signalroom",
    url: "https://signalroom.store/",
    repo: "https://github.com/douphealth/signal-room",
    category: "Operations",
    discipline: "Status monitoring",
    blurb:
      "See which AI and developer services are reporting incidents, then open the provider’s own status report.",
  },
  {
    name: "Stain Solver",
    url: "https://stainsolver.shop/",
    repo: "https://github.com/douphealth/stain-solver",
    category: "Decision tools",
    discipline: "Textile care",
    blurb: "Choose the spill and fabric to find the first step to take before you wash.",
  },
  {
    name: "TenderAtlas",
    url: "https://tenderatlas.shop/",
    repo: "https://github.com/douphealth/tender-atlas",
    category: "Decision tools",
    discipline: "Procurement",
    blurb:
      "Find public procurement notices across official sources and follow each opportunity back to its publisher.",
  },
  {
    name: "SolarPayback",
    url: "https://solarpayback.shop/",
    repo: "https://github.com/douphealth/solar-payback",
    category: "Decision tools",
    discipline: "Energy modelling",
    blurb:
      "Compare the payback period of a rooftop solar quote using local production estimates and your electricity costs.",
    cover: { src: "/work/solarpayback.webp", alt: "Solar panels on a roof at sunset" },
  },
  {
    name: "Check The Tag",
    url: "https://checkthetag.shop/",
    repo: "https://github.com/douphealth/check-the-tag",
    category: "Decision tools",
    discipline: "Laundry care",
    blurb:
      "Match the symbols on a garment label to plain-language washing and drying instructions.",
  },
  {
    name: "STOP THAT!",
    url: "https://stopthat.shop/",
    repo: "https://github.com/douphealth/stop-that",
    category: "Decision tools",
    discipline: "Digital privacy",
    blurb:
      "Look up the setting that controls an unwanted notification, pop-up or autoplay feature.",
  },
  {
    name: "CabinVolt",
    url: "https://cabinvolt.shop/",
    repo: "https://github.com/douphealth/cabin-volt",
    category: "Decision tools",
    discipline: "Air travel",
    blurb:
      "Check a power bank against published airline policies and model-specific recall records before packing.",
  },
  {
    name: "BuyOnce",
    url: "https://buyonce.site/",
    repo: "https://github.com/douphealth/buy-once",
    category: "Decision tools",
    discipline: "Consumer technology",
    blurb: "See which smart-device features keep working when you cancel the subscription.",
    cover: { src: "/work/buyonce.webp", alt: "A video doorbell, security camera and smart ring" },
  },
  {
    name: "Fix or Refund?",
    url: "https://fixorrefund.shop/",
    repo: "https://github.com/douphealth/fix-or-refund",
    category: "Decision tools",
    discipline: "Consumer rights",
    blurb:
      "Explore repair and seller-remedy options for a faulty purchase using EU consumer guidance.",
  },
  {
    name: "BorderCover Atlas",
    url: "https://bordercover.shop/",
    repo: "https://github.com/douphealth/border-cover",
    category: "Decision tools",
    discipline: "Insurance research",
    blurb:
      "Research whether a motor policy covers a cross-border trip and trace each condition to its source.",
    cover: {
      src: "/work/bordercover.webp",
      alt: "A car following a winding Mediterranean coast road",
    },
  },
  {
    name: "Offramp",
    url: "https://offramp-xkm.pages.dev/",
    repo: "https://github.com/douphealth/offramp",
    category: "Decision tools",
    discipline: "Subscription management",
    blurb:
      "Find the cancellation steps for a subscription based on where you signed up and who bills you.",
  },
];

export type MainSite = Project & {
  url: string;
  topic: "Everyday life" | "Work & growth" | "Creative tools";
  discipline: string;
  image: string;
  alt: string;
  illustration?: { medium: string; large: string };
  action: { label: string; url: string };
};

export const mainSites: MainSite[] = [
  {
    name: "GearUpToFit",
    url: "https://gearuptofit.com/",
    category: "Search & publishing",
    discipline: "Running & fitness",
    topic: "Everyday life",
    blurb:
      "Compare running shoes, plan training and use fitness calculators to make your next gear decision.",
    image: "/network/gearuptofit.webp",
    alt: "Runners together on a mountain trail at sunset",
    action: { label: "Open the shoe finder", url: "https://gearuptofit.com/shoe-finder/" },
    repo: "https://github.com/douphealth/gearuptofit",
    flagship: true,
    cover: {
      src: "/network/gearuptofit-cover.webp",
      alt: "Runners together on a mountain trail at sunset",
    },
  },
  {
    name: "Affiliate Marketing for Success",
    url: "https://affiliatemarketingforsuccess.com/",
    category: "Search & publishing",
    discipline: "Independent publishing",
    topic: "Work & growth",
    blurb:
      "Build an affiliate publication with practical guides to content planning, search visibility and monetization.",
    image: "/network/affiliatemarketingforsuccess.webp",
    alt: "An editorial research desk with headphones and a notebook",
    action: {
      label: "Explore the SEO guides",
      url: "https://affiliatemarketingforsuccess.com/seo/",
    },
    repo: "https://github.com/douphealth/affiliatemarketingforsuccess",
  },
  {
    name: "FrenchyFab",
    url: "https://frenchyfab.com/",
    category: "Search & publishing",
    discipline: "French Bulldog care",
    topic: "Everyday life",
    blurb:
      "Find everyday care, training and life-stage guides written for people living with French Bulldogs.",
    image: "/network/frenchyfab.webp",
    alt: "A cream French Bulldog in a garden",
    action: {
      label: "Read the puppy guide",
      url: "https://frenchyfab.com/french-bulldog-puppy-care/",
    },
    repo: "https://github.com/douphealth/frenchyfab",
  },
  {
    name: "Efficient GPT Prompts",
    url: "https://efficientgptprompts.com/",
    category: "AI products",
    discipline: "Prompt design",
    topic: "Creative tools",
    blurb: "Explore structured prompts for creative writing, research and repeatable AI workflows.",
    image: "/network/studio/efficientgptprompts-thumb.webp",
    alt: "Two illuminated panels showing a text prompt and an abstract scoring checklist",
    illustration: {
      medium: "/network/studio/efficientgptprompts-600.webp",
      large: "/network/studio/efficientgptprompts-1200.webp",
    },
    action: {
      label: "Browse the prompt library",
      url: "https://efficientgptprompts.com/ai-prompt-library/",
    },
  },
  {
    name: "Plantastic Haven",
    url: "https://plantastichaven.com/",
    category: "Search & publishing",
    discipline: "Houseplant care",
    topic: "Everyday life",
    blurb:
      "Work through plant symptoms, compare light conditions and choose care guides for your indoor garden.",
    image: "/network/plantastichaven.webp",
    alt: "Philodendrons growing on a sunlit plant shelf",
    cover: {
      src: "/network/plantastichaven-cover.webp",
      alt: "Philodendrons growing on a sunlit plant shelf",
    },
    action: { label: "Try the light calculator", url: "https://plantastichaven.com/#calculator" },
    repo: "https://github.com/douphealth/plantastichaven",
  },
  {
    name: "Mystical Digits",
    url: "https://mysticaldigits.com/",
    category: "Search & publishing",
    discipline: "Numerology",
    topic: "Everyday life",
    blurb:
      "Explore numerology traditions, life-path interpretations and interactive number calculators.",
    image: "/network/studio/mysticaldigits-thumb.webp",
    alt: "A bronze numerology dial with etched rings and a moonstone centre",
    illustration: {
      medium: "/network/studio/mysticaldigits-600.webp",
      large: "/network/studio/mysticaldigits-1200.webp",
    },
    action: {
      label: "Explore the calculators",
      url: "https://mysticaldigits.com/numerology-calculators/",
    },
    repo: "https://github.com/douphealth/mystical-digits",
  },
  {
    name: "Mice Gone Guide",
    url: "https://micegoneguide.com/",
    category: "Search & publishing",
    discipline: "Home care",
    topic: "Everyday life",
    blurb:
      "Identify signs of mouse activity and work through practical prevention and home inspection guides.",
    image: "/network/studio/micegoneguide-thumb.webp",
    alt: "A flashlight, pencil and ruler draw attention to a small gap beneath a baseboard",
    illustration: {
      medium: "/network/studio/micegoneguide-600.webp",
      large: "/network/studio/micegoneguide-1200.webp",
    },
    action: { label: "Open the control planner", url: "https://elimination.micegoneguide.com/" },
    repo: "https://github.com/douphealth/micegoneguide",
  },
  {
    name: "GearUpToGrow",
    url: "https://gearuptogrow.com/",
    category: "Search & publishing",
    discipline: "Focus & habits",
    topic: "Work & growth",
    blurb: "Explore practical methods for sustained focus, habit formation and learning.",
    image: "/network/studio/gearuptogrow-thumb.webp",
    alt: "An open planner and sage-green focus timer in morning light",
    illustration: {
      medium: "/network/studio/gearuptogrow-600.webp",
      large: "/network/studio/gearuptogrow-1200.webp",
    },
    action: { label: "Explore focus guides", url: "https://gearuptogrow.com/focus/" },
    repo: "https://github.com/douphealth/gearuptogrow",
  },
  {
    name: "ImageAlchemy",
    url: "https://imagealchemy.app/",
    category: "Creative tools",
    discipline: "Image optimization",
    topic: "Creative tools",
    blurb:
      "Compress, resize and convert images privately in your browser, including WebP, AVIF, JPEG and PNG.",
    image: "/network/studio/imagealchemy-thumb.webp",
    alt: "A desert photograph passes through violet glass layers and emerges as a smaller image",
    illustration: {
      medium: "/network/studio/imagealchemy-600.webp",
      large: "/network/studio/imagealchemy-1200.webp",
    },
    action: {
      label: "Open the image resizer",
      url: "https://imagealchemy.app/tools/image-resizer",
    },
    repo: "https://github.com/douphealth/image-alchemy-pro",
    flagship: true,
  },
  {
    name: "OpenClaw Skills Hub",
    caseStudy: "openclaw-skills-hub",
    url: "https://openclaw-skillshub.com/",
    category: "AI products",
    discipline: "Agent skills",
    topic: "Creative tools",
    blurb:
      "Browse agent skills by task, read installation guides and inspect the available trust information.",
    image: "/network/studio/openclaw-skillshub-thumb.webp",
    alt: "A teal inspection lens examines one of three interconnected agent-skill tiles",
    illustration: {
      medium: "/network/studio/openclaw-skillshub-600.webp",
      large: "/network/studio/openclaw-skillshub-1200.webp",
    },
    action: { label: "Read the install guide", url: "https://openclaw-skillshub.com/install/" },
    repo: "https://github.com/douphealth/claw-skills-hub",
  },
];

export const cloudflarePicks: Project[] = [
  {
    name: "PromptGrade",
    caseStudy: "promptgrade",
    url: "https://promptgrade.efficientgptprompts.com/",
    repo: "https://github.com/douphealth/neural-prompt-coach",
    category: "AI products",
    discipline: "Prompt design",
    blurb:
      "Paste a prompt to inspect its structure, review a score and compare a suggested rewrite.",
  },
  {
    name: "GrowOS",
    url: "https://grow-stack-engine-945df4aa.pages.dev/",
    repo: "https://github.com/douphealth/grow-stack-engine-945df4aa",
    category: "Decision tools",
    discipline: "Daily planning",
    blurb: "Use a guided self-assessment to turn a personal growth goal into a daily plan.",
  },
  {
    name: "QuizForge AI",
    caseStudy: "quizforge-ai",
    url: "https://quiz-forge-ai-pro.pages.dev/",
    repo: "https://github.com/douphealth/quiz-forge-ai-pro",
    category: "AI products",
    discipline: "Publishing tools",
    blurb: "Turn WordPress content into a quiz and export embeddable HTML for a website.",
  },
  {
    name: "Borderwise",
    url: "https://borderwise.online/",
    category: "Decision tools",
    discipline: "Travel research",
    blurb:
      "Compare rental-car border rules, required documents and published fees before planning a route.",
  },
];

export const projects: Project[] = [
  ...mainSites,
  ...cloudflarePicks,
  ...recentProjects,
  {
    name: "Index Engine",
    flagship: true,
    repo: "https://github.com/douphealth/index-engine",
    category: "Search & publishing",
    blurb: "Discovers, diagnoses and prioritizes URL indexation problems.",
    caseStudy: "index-engine",
  },
  {
    name: "Open FoodScan",
    flagship: true,
    url: "https://food-scan.gearuptofit.com/",
    repo: "https://github.com/douphealth/foodscan",
    category: "AI products",
    blurb: "Barcode intelligence with nutrition, allergens and honest price sources.",
    caseStudy: "foodscan",
  },
  {
    name: "Mission Control",
    flagship: true,
    url: "https://mission-control-21072026.pages.dev/",

    category: "Operations",
    blurb: "One timeline for websites, builds, tasks and infrastructure.",
    caseStudy: "mission-control",
  },
  {
    name: "Plantastic Haven Pro",
    url: "https://procare.plantastichaven.com/",
    category: "AI products",
    blurb: "Plant care planning companion.",
  },
  {
    name: "Mystic Blueprint",
    url: "https://blueprint.mysticaldigits.com/",
    category: "AI products",
    blurb: "Personal numerology blueprint generator.",
  },
  {
    name: "Frenchie Care Compass",
    url: "https://care-plan.frenchyfab.com/",
    repo: "https://github.com/douphealth/frenchie-care-compass",
    category: "AI products",
    blurb: "Personalized French Bulldog care plans.",
  },
  {
    name: "Mice Solver Pro",
    url: "https://elimination.micegoneguide.com/",
    category: "AI products",
    blurb: "Step-by-step rodent elimination planner.",
  },
  {
    name: "RunMatch",
    flagship: true,
    url: "https://runmatch.gearup-flow-master.pages.dev/",
    repo: "https://github.com/douphealth/gearuptofit-runmatch-ai-buddy",
    category: "AI products",
    blurb: "AI running companion and matcher.",
  },
  {
    name: "Fitness Plan",
    url: "https://fitness-plan.gearup-flow-master.pages.dev/",
    category: "AI products",
    blurb: "Personalized fitness plan builder.",
  },
  {
    name: "Shoe Match",
    url: "https://gearuptofit.com/shoe-finder/",
    category: "AI products",
    blurb: "Find the right running shoe.",
  },
  {
    name: "Watch Match",
    url: "https://gearuptofit.com/watch-match",
    category: "AI products",
    blurb: "Find the right fitness watch.",
  },
  {
    name: "Supplement Match",
    url: "https://gearuptofit.com/supplement-match",
    category: "AI products",
    blurb: "Supplement recommendations with context.",
  },
  {
    name: "GearUpToFit Fitness Plan",
    url: "https://gearuptofit.com/fitness-plan",
    category: "AI products",
    blurb: "On-site fitness planning tool.",
  },
  {
    name: "Backlink Command Center",
    repo: "https://github.com/douphealth/backlink-command-center",
    category: "Operations",
    blurb: "Backlink tracking and outreach operations.",
  },
];

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  title: string;
  tagline: string;
  problem: string;
  built: string;
  steps: [string, string, string];
  why: string;
  implementation: string;
  evidence: string;
  measurement: string;
  repo?: string;
  proof?: { url: string; label: string };
  technologies?: string[];
  live?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "promptgrade",
    index: "01",
    name: "PromptGrade",
    kicker: "Prompt evaluation",
    title: "PromptGrade: a reproducible scoring rubric",
    tagline: "What changed between two prompts? I built a score you can take apart.",
    problem: "A rewrite can sound more polished without giving a model clearer instructions.",
    built: "A transparent, eight-part prompt checker that runs in the browser.",
    steps: ["Parse", "Score", "Explain"],
    why: "A single number is a poor writing coach. If I change the audience or remove a constraint, I want to see exactly which check changed, and why. I also want the same input to give the same result twice.",
    implementation:
      "I separated prompt evaluation from model generation. The scorer recognizes whole words and explicit phrases, checks eight dimensions and averages the results. A rewrite goes back through the same rubric as the original. The score is a structural check, not a prediction of model quality.",
    evidence:
      "I ran a set of 15 prompts three times per engine. The revised scorer returned the same score on each repeat. One useful regression case: “specific” must not count as an “if” condition. You can try the actual scoring code on this portfolio.",
    measurement:
      "To test whether a rewrite helps, run both prompts against the same model and compare outputs against the task’s acceptance criteria. Hold the model settings fixed, repeat the runs and review errors without seeing which prompt produced each answer.",
    repo: "https://github.com/douphealth/neural-prompt-coach",
    live: "https://promptgrade.efficientgptprompts.com/",
    proof: {
      url: "https://github.com/douphealth/neural-prompt-coach/blob/1af14baff885dd8eb8fd8f0742a22c5276b4efb6/docs/scoring-consistency.md",
      label: "Scoring report · 15 prompts",
    },
    technologies: ["TypeScript", "Local scoring", "Regression tests"],
  },
  {
    slug: "quizforge-ai",
    index: "02",
    name: "QuizForge AI",
    kicker: "Generative workflows",
    title: "QuizForge AI: from WordPress articles to quizzes",
    tagline: "How do you turn an article into a quiz without handing the model the publish button?",
    problem:
      "Turning a finished article into a quiz meant copying text between a CMS, an AI tool and an editor.",
    built:
      "A WordPress import, model-assisted drafting and a separate review and HTML export flow.",
    steps: ["Import", "Generate", "Review"],
    why: "The hard part is not writing four choices. It is keeping each answer attached to the source material while giving an editor a chance to catch a plausible but incorrect question.",
    implementation:
      "A WordPress proxy retrieves the article. An edge function passes the selected content and quiz settings to a model through OpenRouter. Questions return as structured data. Saving the quiz and exporting embeddable HTML are separate operations, so the draft can be checked before publication.",
    evidence:
      "The generation code specifies question types, answer formats and explanations. Its validation handles the shape of the response. A well-formed response can still be factually wrong, so I keep editorial review in the workflow.",
    measurement:
      "Review a sample against the source, classify wrong answers separately from formatting errors and record how often an editor has to rewrite a question. Those failure modes need different fixes.",
    repo: "https://github.com/douphealth/quiz-forge-ai-pro",
    live: "https://quiz-forge-ai-pro.pages.dev/",
    proof: {
      url: "https://github.com/douphealth/quiz-forge-ai-pro/blob/7d3dd0e1eb7248f31effefa22e61e645cb78cbfb/supabase/functions/gemini-analyze/index.ts",
      label: "Generation pipeline",
    },
    technologies: ["WordPress REST", "Edge functions", "OpenRouter"],
  },
  {
    slug: "openclaw-skills-hub",
    index: "03",
    name: "OpenClaw Skills Hub",
    kicker: "Agent tooling",
    title: "OpenClaw Skills Hub: identity and trust for agent skills",
    tagline: "Two publishers can use the same skill name. Which one are you looking at?",
    problem: "A familiar skill name can point to more than one publisher.",
    built:
      "A directory that lets people compare registry listings and inspect the source before choosing.",
    steps: ["Find", "Compare", "Inspect"],
    why: "A download count can be useful for discovery. It does not say what a piece of code will do when an agent runs it. I wanted the directory to make that distinction visible before anyone chose a skill.",
    implementation:
      "For skills with registry profiles, I group matching names but keep the publisher, version and source link attached to each listing. If a name is ambiguous, the interface shows the competing publishers rather than silently treating them as one project.",
    evidence:
      "The profile component builds its public metadata from registry facts and links back to each publisher’s listing. A registry entry is not a security review, and the absence of a warning is not a guarantee.",
    measurement:
      "Test profiles that share a name, profiles with a single owner and records with incomplete metadata. The key check is whether the displayed publisher, version and source all refer to the same listing.",
    repo: "https://github.com/douphealth/claw-skills-hub",
    live: "https://openclaw-skillshub.com/",
    proof: {
      url: "https://github.com/douphealth/claw-skills-hub/blob/65d98c506b35e0dfa1e712b82b7da3f65a094315/src/components/RegistrySkillProfile.tsx",
      label: "Registry profile component",
    },
    technologies: ["React", "Registry data", "Source attribution"],
  },
  {
    slug: "index-engine",
    index: "04",
    name: "Index Engine",
    kicker: "Technical search",
    title: "Index Engine — Search Indexation Architecture",
    tagline: "From scattered URL issues to an organized system of decisions.",
    problem: "Important URLs can disappear from search without an obvious reason.",
    built:
      "URL discovery, prioritized diagnosis and a protected dashboard connected to a scheduled agent.",
    steps: ["Discover", "Diagnose", "Prioritize"],
    why: "Large publishing portfolios can contain indexable pages that do not appear in Google Search. Manual diagnosis is difficult to scale across properties.",
    implementation:
      "I split the work between a scheduled agent and a protected Cloudflare dashboard. The agent inventories URLs and ranks recoverable issues. The dashboard lets me review the evidence and request a follow-up check.",
    evidence:
      "The repository documents the worker, the agent and the data stored in D1 and KV. A submission is a request to a search engine. It is not proof of indexing.",
    measurement:
      "Compare indexing status and search clicks for the same set of URLs before and after a fix. Keep pages with missing inspection data separate from pages known to be excluded.",
    repo: "https://github.com/douphealth/index-engine",
  },
  {
    slug: "foodscan",
    index: "05",
    name: "Open FoodScan",
    kicker: "Everyday intelligence",
    title: "Open FoodScan — Food Intelligence",
    tagline: "Food decisions made clearer — without pretending uncertain data is fact.",
    problem: "Labels, allergens and prices are difficult to compare reliably.",
    built:
      "Barcode intelligence with nutrition context, allergen checks and transparent price-source rules.",
    steps: ["Scan", "Understand", "Choose"],
    why: "Shoppers need to interpret product nutrition grades, ingredient warnings, alternatives and supermarket price information without confusing estimates with verified observations.",
    implementation:
      "The public repository documents a barcode-driven consumer app that distinguishes recent recorded prices, historical prices, estimates and records without verified pricing.",
    evidence:
      "The source separates recorded prices by market and currency. Open the pricing rules to see why a previous observation is different from a current price.",
    measurement:
      "Measure successful product scans, resolved alternatives, incomplete-record refusals and conversion events using real instrumentation.",
    repo: "https://github.com/douphealth/foodscan",
    live: "https://food-scan.gearuptofit.com/",
  },
  {
    slug: "mission-control",
    index: "06",
    name: "Mission Control",
    kicker: "Operating systems",
    title: "Mission Control — Digital Operations Platform",
    tagline: "One place to see the work, the priorities and the next decision.",
    problem: "Websites, builds, tasks and infrastructure were fragmented across multiple tools.",
    built:
      "Unified capture, explainable priorities and a dashboard for specialized management modules.",
    steps: ["Capture", "Prioritize", "Review"],
    why: "Repository changes, publishing workflows, tasks, content audits, cloud deployments and personal operations can fragment decision making.",
    implementation:
      "I brought the timeline, task capture and priority queue together with separate views of the GitHub repositories and Cloudflare deployments.",
    evidence:
      "The dashboard brings the project timeline and deployment inventory together. A completed build only establishes that code shipped. It cannot tell me whether an authenticated integration still works.",
    measurement:
      "Review authenticated inventory completeness, cross-device synchronization durability, uptime and task completion metrics before reporting measured gains.",

    live: "https://mission-control-21072026.pages.dev/",
  },
];

export const heroLayers = [
  { title: "Source", copy: "Start with an article, a prompt or a registry record." },
  { title: "Model", copy: "Use a model for drafting. Use rules where repeatability matters." },
  { title: "Review", copy: "Show the source and leave the final decision to a person." },
] as const;

export const promptSamples = [
  { label: "First draft", text: "Write a blog post about marketing" },
  {
    label: "With context",
    text: "Write a 500-word blog post about email marketing for small business owners. Use a friendly tone and include 3 examples.",
  },
  {
    label: "With safeguards",
    text: "You are an email marketing editor.\nAudience: small business owners starting a newsletter.\nTask: write a 500-word blog post about email marketing. Explain how to compare two campaigns by reply rate.\nFormat: use a friendly tone and include 3 examples and a comparison table.\nRules: only use the supplied figures. If a figure is missing, say so. Do not invent results. Verify each claim against the examples.\nInput:\n[CAMPAIGN DATA]",
  },
] as const;
