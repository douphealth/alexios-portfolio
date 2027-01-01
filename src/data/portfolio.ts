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

/** Topics of the app collection on the home page, in the order of the filter buttons. */
export const appTopics = [
  "AI & software",
  "Health & running",
  "Home, plants & pets",
  "Money, work & travel",
  "Making & fun",
] as const;

export type AppTopic = (typeof appTopics)[number];

/** Topics of the websites. */
export const siteTopics = ["Everyday life", "Work & growth", "Creative tools"] as const;

export type App = Project & {
  url: string;
  discipline: string;
  group: AppTopic;
  /** A real picture of the live app: 800 × 450 WebP in public/apps, under 45 KB. */
  shot: { src: string; alt: string };
};

/** Set this to false to take Pithami off the list. */
const SHOW_PITHAMI: boolean = true;

const pithami: App = {
  name: "Pithami",
  url: "https://pithami.pages.dev/",
  repo: "https://github.com/douphealth/pithami",
  category: "Decision tools",
  discipline: "Room planning",
  group: "Home, plants & pets",
  blurb:
    "Measure a room with your phone and see how the furniture you already own could fit better.",
  shot: { src: "/apps/pithami.webp", alt: "Pithami with a furnished room seen from above" },
};

/** Every app, newest first. The first six are shown before a visitor picks a topic. */
export const recentProjects: App[] = [
  {
    name: "Homeswitch",
    url: "https://diakoptis.pages.dev/en/",
    repo: "https://github.com/douphealth/diakoptis",
    category: "Decision tools",
    discipline: "Home internet",
    group: "Home, plants & pets",
    blurb:
      "See who is on your home Wi-Fi and cut the internet for any device from one screen on your own computer.",
    shot: { src: "/apps/homeswitch.webp", alt: "Homeswitch with a painted house and its devices" },
  },
  {
    name: "Roadmuse",
    url: "https://douphealth.github.io/roadmuse/",
    repo: "https://github.com/douphealth/roadmuse",
    category: "Decision tools",
    discipline: "Route preview",
    group: "Money, work & travel",
    blurb:
      "Pick two places and see the real road in 3D from the driver’s seat before you go, by car, scooter or bicycle.",
    shot: { src: "/apps/roadmuse.webp", alt: "Roadmuse with an orange car on a coast road" },
  },
  {
    name: "Kind Tide",
    url: "https://kind-tide.gearuptofit.com/",
    category: "Decision tools",
    discipline: "Daily movement",
    group: "Health & running",
    blurb: "Get one calm answer each morning: go, go easy or rest. No watch and no account.",
    shot: { src: "/apps/kind-tide.webp", alt: "Kind Tide with a red-sailed boat in a harbour" },
  },
  {
    name: "Best at What",
    url: "https://pinpoint-ai-47c.pages.dev/",
    category: "AI products",
    discipline: "AI model comparison",
    group: "AI & software",
    blurb:
      "See which AI models score highest on independent tests, what each would cost you and which one suits your job.",
    shot: {
      src: "/apps/best-at-what.webp",
      alt: "Best at What with AI models shown as balls, larger for a higher score",
    },
  },
  {
    name: "Topsoil",
    url: "https://plants.plantastichaven.com/",
    category: "Decision tools",
    discipline: "Houseplant care",
    group: "Home, plants & pets",
    blurb:
      "Find out if a houseplant needs water today and why, or look up whether it is toxic to pets and children.",
    shot: { src: "/apps/topsoil.webp", alt: "Topsoil asking: does it need water today?" },
  },
  {
    name: "Long Light",
    url: "https://run.gearuptofit.com/",
    category: "Decision tools",
    discipline: "Running plans",
    group: "Health & running",
    blurb:
      "Find out what you can run today and get a plan that is built from it and changes after every run.",
    shot: { src: "/apps/long-light.webp", alt: "Long Light with the words Start where you are" },
  },
  {
    name: "Your Year",
    url: "https://year.mysticaldigits.com/",
    category: "Creative tools",
    discipline: "Private journal",
    group: "Making & fun",
    blurb:
      "See your life as rows of nine years and add a lamp for each thing that happened, in a journal that stays on your phone.",
    shot: {
      src: "/apps/your-year.webp",
      alt: "Your Year with an example life drawn as rows of years",
    },
  },
  ...(SHOW_PITHAMI ? [pithami] : []),
  {
    name: "Plaka",
    url: "https://plaka-3d.pages.dev/",
    category: "Creative tools",
    discipline: "3D printing",
    group: "Making & fun",
    blurb:
      "Pick a design such as a pot, box or hook, type your measurements and download a 3MF file to print. No CAD needed.",
    shot: { src: "/apps/plaka.webp", alt: "Plaka with a plant pot and sliders for its size" },
  },
  {
    name: "Signalroom",
    url: "https://signalroom.store/",
    repo: "https://github.com/douphealth/signal-room",
    category: "Operations",
    discipline: "Status monitoring",
    group: "AI & software",
    shot: {
      src: "/apps/signalroom.webp",
      alt: "Signalroom showing how many services are clear or need attention",
    },
    blurb:
      "See which AI and developer services are reporting incidents, then open the provider’s own status report.",
  },
  {
    name: "Stain Solver",
    url: "https://stainsolver.shop/",
    repo: "https://github.com/douphealth/stain-solver",
    category: "Decision tools",
    discipline: "Textile care",
    group: "Home, plants & pets",
    shot: { src: "/apps/stain-solver.webp", alt: "Stain Solver asking what spilled" },
    blurb: "Choose the spill and fabric to find the first step to take before you wash.",
  },
  {
    name: "TenderAtlas",
    url: "https://tenderatlas.shop/",
    repo: "https://github.com/douphealth/tender-atlas",
    category: "Decision tools",
    discipline: "Procurement",
    group: "Money, work & travel",
    shot: {
      src: "/apps/tender-atlas.webp",
      alt: "TenderAtlas with a search box and the latest notices",
    },
    blurb:
      "Find public procurement notices across official sources and follow each opportunity back to its publisher.",
  },
  {
    name: "SolarPayback",
    url: "https://solarpayback.shop/",
    repo: "https://github.com/douphealth/solar-payback",
    category: "Decision tools",
    discipline: "Energy modelling",
    group: "Money, work & travel",
    shot: {
      src: "/apps/solar-payback.webp",
      alt: "SolarPayback start page with solar panels on a roof",
    },
    blurb:
      "Compare the payback period of a rooftop solar quote using local production estimates and your electricity costs.",
  },
  {
    name: "Check The Tag",
    url: "https://checkthetag.shop/",
    repo: "https://github.com/douphealth/check-the-tag",
    category: "Decision tools",
    discipline: "Laundry care",
    group: "Home, plants & pets",
    shot: {
      src: "/apps/check-the-tag.webp",
      alt: "Check The Tag with care symbols on a clothing label",
    },
    blurb:
      "Match the symbols on a garment label to plain-language washing and drying instructions.",
  },
  {
    name: "STOP THAT!",
    url: "https://stopthat.shop/",
    repo: "https://github.com/douphealth/stop-that",
    category: "Decision tools",
    discipline: "Digital privacy",
    group: "AI & software",
    shot: { src: "/apps/stop-that.webp", alt: "STOP THAT! with a list of annoying notifications" },
    blurb:
      "Look up the setting that controls an unwanted notification, pop-up or autoplay feature.",
  },
  {
    name: "CabinVolt",
    url: "https://cabinvolt.shop/",
    repo: "https://github.com/douphealth/cabin-volt",
    category: "Decision tools",
    discipline: "Air travel",
    group: "Money, work & travel",
    shot: { src: "/apps/cabin-volt.webp", alt: "CabinVolt asking: can this power bank fly?" },
    blurb:
      "Check a power bank against published airline policies and model-specific recall records before packing.",
  },
  {
    name: "BuyOnce",
    url: "https://buyonce.site/",
    repo: "https://github.com/douphealth/buy-once",
    category: "Decision tools",
    discipline: "Consumer technology",
    group: "Money, work & travel",
    shot: {
      src: "/apps/buy-once.webp",
      alt: "BuyOnce with a video doorbell, a camera and a smart ring",
    },
    blurb: "See which smart-device features keep working when you cancel the subscription.",
  },
  {
    name: "Fix or Refund?",
    url: "https://fixorrefund.shop/",
    repo: "https://github.com/douphealth/fix-or-refund",
    category: "Decision tools",
    discipline: "Consumer rights",
    group: "Money, work & travel",
    shot: { src: "/apps/fix-or-refund.webp", alt: "Fix or Refund? start page for broken products" },
    blurb:
      "Explore repair and seller-remedy options for a faulty purchase using EU consumer guidance.",
  },
  {
    name: "BorderCover Atlas",
    url: "https://bordercover.shop/",
    repo: "https://github.com/douphealth/border-cover",
    category: "Decision tools",
    discipline: "Insurance research",
    group: "Money, work & travel",
    shot: { src: "/apps/border-cover.webp", alt: "BorderCover Atlas with a car on a coast road" },
    blurb:
      "Research whether a motor policy covers a cross-border trip and trace each condition to its source.",
  },
  {
    name: "Offramp",
    url: "https://offramp-xkm.pages.dev/",
    repo: "https://github.com/douphealth/offramp",
    category: "Decision tools",
    discipline: "Subscription management",
    group: "Money, work & travel",
    shot: { src: "/apps/offramp.webp", alt: "Offramp with a search box for subscriptions" },
    blurb:
      "Find the cancellation steps for a subscription based on where you signed up and who bills you.",
  },
  {
    name: "FoodScan",
    caseStudy: "foodscan",
    url: "https://food-scan.gearuptofit.com/",
    repo: "https://github.com/douphealth/foodscan",
    category: "Decision tools",
    discipline: "Food labels",
    group: "Health & running",
    flagship: true,
    blurb:
      "Scan food barcodes to read the grade and ingredients, then see which packet compares best.",
    shot: { src: "/apps/foodscan.webp", alt: "FoodScan asking: which one should I take?" },
  },
  {
    name: "The Daily Table",
    url: "https://daily-table.gearuptofit.com/",
    category: "Decision tools",
    discipline: "Recipes & meal plans",
    group: "Health & running",
    blurb:
      "Enter the food you have at home to see what you can cook now, then plan the week and its shopping.",
    shot: {
      src: "/apps/daily-table.webp",
      alt: "The Daily Table with four dinners on a wooden table",
    },
  },
  {
    name: "Fitness Plan",
    url: "https://fitness-plan.gearuptofit.com/",
    category: "Decision tools",
    discipline: "Workout plans",
    group: "Health & running",
    blurb:
      "Build an eight-week workout plan around your goal, equipment and free days, then log each session.",
    shot: { src: "/apps/fitness-plan.webp", alt: "Fitness Plan with an example training week" },
  },
  {
    name: "Shoe Finder",
    url: "https://gearuptofit.com/shoe-finder/",
    category: "Decision tools",
    discipline: "Running shoes",
    group: "Health & running",
    blurb:
      "Answer ten questions about where you run and how you like shoes to feel, and get one pair to try first.",
    shot: { src: "/apps/shoe-finder.webp", alt: "Shoe Finder asking where you will use the shoes" },
  },
  {
    name: "Watch Match",
    url: "https://gearuptofit.com/watch-match/",
    category: "Decision tools",
    discipline: "Fitness watches",
    group: "Health & running",
    blurb:
      "Compare fitness watches by phone, budget, size and battery life, or take a quiz for a shortlist.",
    shot: {
      src: "/apps/watch-match.webp",
      alt: "Watch Match with two fitness watches side by side",
    },
  },
  {
    name: "Supplement Match",
    url: "https://gearuptofit.com/supplement-match/",
    category: "Decision tools",
    discipline: "Food & supplements",
    group: "Health & running",
    blurb:
      "Tap what you eat on a normal day to see what your food already covers before you look at supplements.",
    shot: {
      src: "/apps/supplement-match.webp",
      alt: "Supplement Match with an example plate of food",
    },
  },
  {
    name: "ProCare",
    url: "https://procare.plantastichaven.com/",
    category: "Decision tools",
    discipline: "Plant rescue",
    group: "Home, plants & pets",
    blurb:
      "Answer seven questions about a struggling houseplant and get a seven-day checklist to follow.",
    shot: { src: "/apps/procare.webp", alt: "ProCare start page with houseplants by a window" },
  },
  {
    name: "Frenchie Care Plan",
    url: "https://care-plan.frenchyfab.com/",
    repo: "https://github.com/douphealth/frenchie-care-compass",
    category: "Decision tools",
    discipline: "French Bulldog care",
    group: "Home, plants & pets",
    blurb:
      "Answer a few questions about your French Bulldog and get a routine for feeding, exercise and grooming.",
    shot: {
      src: "/apps/frenchie-care-plan.webp",
      alt: "Frenchie Care Plan with a sitting French Bulldog",
    },
  },
  {
    name: "Mouse Control Planner",
    url: "https://elimination.micegoneguide.com/",
    category: "Decision tools",
    discipline: "Pest control",
    group: "Home, plants & pets",
    blurb:
      "Answer seven questions about the signs you have seen and get steps for today and this week, each with its source.",
    shot: {
      src: "/apps/mouse-control-planner.webp",
      alt: "Mouse Control Planner with a drawing of a house",
    },
  },
  {
    name: "Mystic Blueprint",
    url: "https://blueprint.mysticaldigits.com/",
    category: "Creative tools",
    discipline: "Numerology",
    group: "Making & fun",
    blurb:
      "Enter a birth name and date to read your six core numerology numbers, for reflection and entertainment.",
    shot: {
      src: "/apps/mystic-blueprint.webp",
      alt: "Mystic Blueprint form for a birth name and date",
    },
  },
  {
    name: "PromptGrade",
    caseStudy: "promptgrade",
    url: "https://promptgrade.efficientgptprompts.com/",
    repo: "https://github.com/douphealth/neural-prompt-coach",
    category: "AI products",
    discipline: "Prompt design",
    group: "AI & software",
    blurb:
      "Paste a prompt to inspect its structure, review a score and compare a suggested rewrite.",
    shot: { src: "/apps/promptgrade.webp", alt: "PromptGrade with an empty box for a prompt" },
  },
  {
    name: "QuizForge AI",
    caseStudy: "quizforge-ai",
    url: "https://quiz-forge-ai-pro.pages.dev/",
    repo: "https://github.com/douphealth/quiz-forge-ai-pro",
    category: "AI products",
    discipline: "Publishing tools",
    group: "AI & software",
    blurb:
      "Turn an article into a quiz with free AI, review it, then publish it under a link or export embeddable HTML for a website.",
    shot: { src: "/apps/quizforge-ai.webp", alt: "QuizForge AI asking for an article address" },
  },
  {
    name: "Borderwise",
    url: "https://borderwise.online/",
    category: "Decision tools",
    discipline: "Travel research",
    group: "Money, work & travel",
    blurb:
      "Compare rental-car border rules, required documents and published fees before planning a route.",
    shot: {
      src: "/apps/borderwise.webp",
      alt: "Borderwise asking: can your rental car cross the border?",
    },
  },
  {
    name: "GrowOS",
    url: "https://grow-plan.gearuptogrow.com/",
    repo: "https://github.com/douphealth/grow-stack-engine-945df4aa",
    category: "Decision tools",
    discipline: "Daily planning",
    group: "Money, work & travel",
    blurb: "Use a guided self-assessment to turn a personal growth goal into a daily plan.",
    shot: { src: "/apps/growos.webp", alt: "GrowOS start page asking for your name" },
  },
  {
    name: "Affiliate Toolkit",
    url: "https://affiliatemarketingforsuccess.com/tools/",
    category: "Decision tools",
    discipline: "Calculators and checkers",
    group: "Money, work & travel",
    blurb:
      "Use 17 free calculators, planners and page checks for a small publishing business, with no sign-up.",
    shot: {
      src: "/apps/affiliate-tools.webp",
      alt: "The list of free affiliate marketing tools",
    },
  },
  {
    name: "Affiliate Marketing 101",
    url: "https://affiliate-marketing-101.affiliatemarketingforsuccess.com/",
    category: "Decision tools",
    discipline: "Free course",
    group: "Money, work & travel",
    blurb: "Learn affiliate marketing in 12 short lessons, each with a question and a task.",
    shot: {
      src: "/apps/affiliate-101.webp",
      alt: "The twelve lessons of Affiliate Marketing 101",
    },
  },
  {
    name: "Content Planner",
    url: "https://content-optimizer-pro.affiliatemarketingforsuccess.com/",
    category: "AI products",
    discipline: "Topic planning",
    group: "AI & software",
    blurb:
      "Turn one topic into a main page and 4 to 12 supporting pages, with the questions and links for each.",
    shot: { src: "/apps/content-planner.webp", alt: "Content Planner with one topic to plan" },
  },
];

export type MainSite = Project & {
  url: string;
  topic: (typeof siteTopics)[number];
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
    action: {
      label: "Try the window light finder",
      url: "https://plantastichaven.com/#calculator",
    },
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
    repo: "https://github.com/douphealth/form-beauty-studio",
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

export const projects: Project[] = [
  ...mainSites,
  ...recentProjects,
  {
    name: "Index Engine",
    flagship: true,
    repo: "https://github.com/douphealth/index-engine",
    category: "Search & publishing",
    blurb: "Discovers, diagnoses and prioritizes URL indexation problems.",
    caseStudy: "index-engine",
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
      "I ran a set of 15 prompts three times per engine. The revised scorer returned the same score on each repeat. One useful regression case: “specific” must not count as an “if” condition. The lab on this portfolio runs that scoring code. The live app has moved to a newer version that first works out the kind of job and leaves out checks it doesn’t need, so its score can differ.",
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
      "An article import, model-assisted drafting with a second check, and a separate review and HTML export flow.",
    steps: ["Import", "Generate", "Review"],
    why: "The hard part is not writing four choices. It is keeping each answer attached to the source material while giving an editor a chance to catch a plausible but incorrect question.",
    implementation:
      "The server reads the article, through the WordPress REST API where there is one. A model on Cloudflare Workers AI drafts more questions than were asked for. A second call answers every question from the article without seeing which answer is marked, and questions where the two disagree are dropped. Saving, publishing and exporting are separate steps, so the draft can be reviewed first.",
    evidence:
      "In a trial with seven deliberately wrong and seven right answers, run twice, the check let none of the wrong ones through and dropped none of the right ones. That is a small sample, and a question can still be poorly chosen, so editorial review stays in the workflow.",
    measurement:
      "Review a sample against the source, classify wrong answers separately from formatting errors and record how often an editor has to rewrite a question. Those failure modes need different fixes.",
    repo: "https://github.com/douphealth/quiz-forge-ai-pro",
    live: "https://quiz-forge-ai-pro.pages.dev/",
    proof: {
      url: "https://github.com/douphealth/quiz-forge-ai-pro/blob/dc78751855c253de05a1ea4a09914a5b2b7a74ea/src/shared/quiz.ts",
      label: "Generation pipeline",
    },
    technologies: ["WordPress REST", "Workers AI", "Durable Objects"],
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
    name: "FoodScan",
    kicker: "Everyday intelligence",
    title: "FoodScan — Food Intelligence",
    tagline: "Food decisions made clearer — without pretending uncertain data is fact.",
    problem: "Labels, allergens and prices are difficult to compare reliably.",
    built:
      "Barcode intelligence with nutrition context, allergen checks and transparent price-source rules.",
    steps: ["Scan", "Understand", "Choose"],
    why: "Shoppers need to interpret product nutrition grades, ingredient warnings, alternatives and supermarket price information without confusing estimates with verified observations.",
    implementation:
      "The public repository documents a barcode-driven consumer app that distinguishes recent recorded prices, historical prices, estimates and records without verified pricing.",
    evidence:
      "The source separates recorded prices by market and currency, and gives each one its date, so an old observation is not presented as today’s price.",
    measurement:
      "Measure successful product scans, resolved alternatives, incomplete-record refusals and conversion events using real instrumentation.",
    repo: "https://github.com/douphealth/foodscan",
    live: "https://food-scan.gearuptofit.com/",
  },
];

/** The Cloudflare parts a system uses, in the order of the table columns. */
export const cloudflareParts = [
  { id: "Worker", note: "Runs on its own" },
  { id: "Pages Functions", note: "Runs with a site" },
  { id: "D1", note: "SQL database" },
  { id: "KV", note: "Key–value store" },
  { id: "Durable Object", note: "Keeps state" },
  { id: "Cron", note: "Runs on a timer" },
] as const;

export type CloudflarePart = (typeof cloudflareParts)[number]["id"];

export type CloudflareSystem = {
  name: string;
  does: string;
  detail: string;
  parts: CloudflarePart[];
  live?: string;
  repo: string;
  caseStudy?: string;
};

/**
 * Projects that run their own code on Cloudflare. Each part was read in the linked repository on
 * 31 December 2026 (wrangler files, functions/ folders and _worker.js). Don’t add a part from memory.
 */
export const cloudflareSystems: CloudflareSystem[] = [
  {
    name: "Index Engine",
    does: "Finds pages that dropped out of search",
    detail:
      "A password-protected dashboard. D1 keeps decisions and run history, KV keeps the crawl results, and a timer checks every 15 minutes that the daily run worked.",
    parts: ["Worker", "D1", "KV", "Cron"],
    repo: "https://github.com/douphealth/index-engine",
    caseStudy: "index-engine",
  },
  {
    name: "FoodScan",
    does: "Looks up barcodes and recorded prices",
    detail:
      "One Pages Worker answers the barcode, product and price pages. Recorded prices are kept in D1 with their market and date.",
    parts: ["Pages Functions", "D1"],
    live: "https://food-scan.gearuptofit.com/",
    repo: "https://github.com/douphealth/foodscan",
    caseStudy: "foodscan",
  },
  {
    name: "TenderAtlas",
    does: "Collects public procurement notices",
    detail:
      "Reads TED, BOAMP, KIMDIS, Find a Tender, SAM.gov and the World Bank. A timer fetches new notices every six hours and D1 makes them searchable.",
    parts: ["Worker", "D1", "Cron"],
    live: "https://tenderatlas.shop/",
    repo: "https://github.com/douphealth/tender-atlas",
  },
  {
    name: "Pithami",
    does: "Takes orders for room plans",
    detail: "Pages Functions handle checkout and payment confirmation. Orders are stored in D1.",
    parts: ["Pages Functions", "D1"],
    live: "https://pithami.pages.dev/",
    repo: "https://github.com/douphealth/pithami",
  },
  {
    name: "PromptGrade",
    does: "Checks licences and payments",
    detail:
      "Pages Functions verify a premium licence. The prompt scoring itself runs in your browser.",
    parts: ["Pages Functions"],
    live: "https://promptgrade.efficientgptprompts.com/",
    repo: "https://github.com/douphealth/neural-prompt-coach",
    caseStudy: "promptgrade",
  },
  {
    name: "OpenClaw Skills Hub",
    does: "Sends the site’s email and serves its MCP endpoint",
    detail:
      "A separate Worker runs the newsletter: a Durable Object keeps subscribers and a timer sends the next message each hour. Pages Functions serve the MCP endpoint and the paid bundle.",
    parts: ["Worker", "Pages Functions", "Durable Object", "Cron"],
    live: "https://openclaw-skillshub.com/",
    repo: "https://github.com/douphealth/claw-skills-hub",
    caseStudy: "openclaw-skills-hub",
  },
  {
    name: "This portfolio",
    does: "Renders the page you are reading",
    detail:
      "Each page is built on the server from two typed data files, then sent to your browser.",
    parts: ["Pages Functions"],
    live: "https://alexios-portfolio.pages.dev/",
    repo: "https://github.com/douphealth/alexios-portfolio",
  },
];

/** Return the root domain (e.g. "gearuptofit.com") for matching companion apps to parent websites. */
export function rootDomain(url: string): string {
  try {
    const parts = new URL(url).hostname.replace(/^www\./, "").split(".");
    return parts.slice(-2).join(".");
  } catch {
    return url;
  }
}

/** Where an app lives: on one of my websites, on its own domain, or on a pages.dev address. */
export function homeOf(url: string): "One of my websites" | "Its own domain" | "pages.dev" {
  if (new URL(url).hostname.endsWith(".pages.dev")) return "pages.dev";
  return mainSites.some((s) => rootDomain(s.url) === rootDomain(url))
    ? "One of my websites"
    : "Its own domain";
}

export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** The apps that live on a website’s domain, as a subdomain or a path. */
export function appsOnSite(siteUrl: string): App[] {
  const root = rootDomain(siteUrl);
  return recentProjects.filter((app) => rootDomain(app.url) === root);
}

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
