/**
 * How everything fits together: the websites, the apps made for them and the programs that look after them.
 * Names, addresses and source links come from portfolio.ts. This file adds, for each one, who it is for,
 * what it does and what a person leaves with.
 *
 * Figures were counted on the live sites on 30 December 2026 (COUNTED_ON). Count again before changing one.
 */
import { projects } from "./portfolio";

export const COUNTED_ON = "30 December 2026";

export type Kind = "Website" | "App" | "Program";
export type NetworkItem = {
  id: string;
  name: string;
  kind: Kind;
  subject: string;
  /** Who it is for. */
  who: string;
  /** What it does. */
  does: string;
  /** What a person leaves with. */
  gives: string;
  built: string;
  url?: string | undefined;
  repo?: string | undefined;
  caseStudy?: string | undefined;
  shot?: { src: string; alt: string };
};

type Draft = Omit<NetworkItem, "id" | "name" | "kind" | "url" | "repo" | "caseStudy" | "shot"> & {
  shot: string;
  alt: string;
};

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function make(kind: Kind, name: string, { shot, alt, ...text }: Draft): NetworkItem {
  const record = projects.find((p) => p.name === name);
  if (!record) throw new Error(`${name} is missing from portfolio.ts`);
  return {
    id: slug(name),
    name,
    kind,
    ...text,
    url: record.url,
    repo: record.repo,
    caseStudy: record.caseStudy,
    shot: { src: shot, alt },
  };
}
const site = (name: string, draft: Draft) => make("Website", name, draft);
const app = (name: string, draft: Draft) => make("App", name, draft);

const PAGE = "Plain JavaScript on Cloudflare, no framework";
const START = "React, TypeScript and TanStack Start on Cloudflare";
const REACT = "React and TypeScript, built with Vite, on Cloudflare";
const WORDPRESS = "WordPress, with page designs and tools I wrote for it";

export type Family = { site: NetworkItem; apps: NetworkItem[] };

/** The eight WordPress sites. The programs below look after these. */
export const families: Family[] = [
  {
    site: site("GearUpToFit", {
      subject: "Running and fitness",
      who: "Everyday runners choosing shoes, a watch or a plan",
      does: "Publishes shoe and watch guides that name the trade-offs, and calculators that name their formula.",
      gives: "A short list they can explain, instead of twenty open tabs.",
      built: WORDPRESS + ". 405 articles.",
      shot: "/sites/gearuptofit.webp",
      alt: "GearUpToFit home page with runners in evening light",
    }),
    apps: [
      app("Shoe Finder", {
        subject: "Running shoes",
        who: "Runners who don’t know which shoe suits them",
        does: "Asks ten questions about terrain, feel, width and budget.",
        gives: "One pair to try first, why it fits and what would change the answer.",
        built: "React, running inside the WordPress site",
        shot: "/apps/shoe-finder.webp",
        alt: "Shoe Finder asking its first question",
      }),
      app("Watch Match", {
        subject: "Fitness watches",
        who: "Anyone comparing fitness watches",
        does: "Filters 88 watches by phone, budget, case size and battery life, or runs a nine-question quiz.",
        gives: "A ranked shortlist with the reasons beside each watch.",
        built: START,
        shot: "/apps/watch-match.webp",
        alt: "Watch Match with a quiz and a comparison of watches",
      }),
      app("Supplement Match", {
        subject: "Food and supplements",
        who: "People about to buy a supplement",
        does: "Looks at what they eat on a normal day before it looks at any product.",
        gives: "What their food already covers, and what the evidence says about the rest.",
        built: START,
        shot: "/apps/supplement-match.webp",
        alt: "Supplement Match with foods to tap",
      }),
      app("FoodScan", {
        subject: "Food labels",
        who: "Shoppers in front of the shelf",
        does: "Reads a barcode and shows the grade, the ingredients and recorded prices with their date.",
        gives: "Which packet compares best, and which facts are missing.",
        built: PAGE + ". Saved foods work offline.",
        shot: "/apps/foodscan.webp",
        alt: "FoodScan with a product grade",
      }),
      app("The Daily Table", {
        subject: "Recipes and meal plans",
        who: "Anyone with food at home and no idea for dinner",
        does: "Matches the food they have with 84 measured recipes.",
        gives: "Something to cook now, a plan for the week and its shopping list.",
        built: PAGE,
        shot: "/apps/daily-table.webp",
        alt: "The Daily Table with recipes for the food at home",
      }),
      app("Fitness Plan", {
        subject: "Workout plans",
        who: "People starting to train again",
        does: "Builds eight weeks of training from their goal, equipment and free days.",
        gives: "A schedule to follow, a log for each session and a PDF to print.",
        built: REACT,
        shot: "/apps/fitness-plan.webp",
        alt: "Fitness Plan with an eight-week programme",
      }),
      app("Long Light", {
        subject: "Running plans",
        who: "Beginners, and runners coming back",
        does: "Finds out what they can run today and builds the plan from that.",
        gives: "A plan that changes after every run. No account.",
        built: PAGE + ". Data stays on the phone.",
        shot: "/apps/long-light.webp",
        alt: "Long Light with the words Start where you are",
      }),
      app("Kind Tide", {
        subject: "Daily movement",
        who: "People who want to move without a watch telling them off",
        does: "Looks at what they did and how they feel.",
        gives: "One calm answer each morning: go, go easy or rest.",
        built: PAGE + ". Data stays on the phone.",
        shot: "/apps/kind-tide.webp",
        alt: "Kind Tide with a red-sailed boat in a harbour",
      }),
    ],
  },
  {
    site: site("Plantastic Haven", {
      subject: "Houseplant care",
      who: "People keeping plants alive in ordinary homes",
      does: "Publishes care guides, a symptom decoder and a window light finder.",
      gives: "The likely cause of a problem and what to do about it first.",
      built: WORDPRESS + ". 134 articles.",
      shot: "/sites/plantastichaven.webp",
      alt: "Plantastic Haven home page with a trailing philodendron",
    }),
    apps: [
      app("Topsoil", {
        subject: "Houseplant care",
        who: "Anyone who waters by guesswork",
        does: "Learns how fast each pot dries out and looks up what is toxic to pets.",
        gives: "Water today or not, and why.",
        built: PAGE + ". Data stays on the phone.",
        shot: "/apps/topsoil.webp",
        alt: "Topsoil asking: does it need water today?",
      }),
      app("ProCare", {
        subject: "Plant rescue",
        who: "Owners of a plant that is struggling",
        does: "Asks seven questions about the plant and its place.",
        gives: "A seven-day rescue checklist. A paid upgrade adds a garden and a calendar.",
        built: REACT,
        shot: "/apps/procare.webp",
        alt: "ProCare plant assessment",
      }),
    ],
  },
  {
    site: site("FrenchyFab", {
      subject: "French Bulldog care",
      who: "People living with a French Bulldog",
      does: "Publishes breed-specific guides on breathing, heat, food, training and puppies.",
      gives: "What is normal for the breed, and when to call a vet.",
      built: WORDPRESS + ". 126 articles.",
      shot: "/sites/frenchyfab.webp",
      alt: "FrenchyFab home page with a cream French Bulldog",
    }),
    apps: [
      app("Frenchie Care Plan", {
        subject: "French Bulldog care",
        who: "New and worried Frenchie owners",
        does: "Asks about the dog’s age, needs and daily life.",
        gives: "A routine for feeding, exercise and grooming. There is a paid upgrade.",
        built: REACT,
        shot: "/apps/frenchie-care-plan.webp",
        alt: "Frenchie Care Plan start page",
      }),
    ],
  },
  {
    site: site("Mice Gone Guide", {
      subject: "Mice at home",
      who: "Households that have just heard scratching",
      does: "Shows how to confirm the signs, trap safely, clean up and close the gaps.",
      gives: "The next step for the room they are standing in.",
      built: WORDPRESS + ". 30 guides.",
      shot: "/sites/micegoneguide.webp",
      alt: "Mice Gone Guide home page with a house in cross-section",
    }),
    apps: [
      app("Mouse Control Planner", {
        subject: "Pest control",
        who: "Anyone who found droppings this morning",
        does: "Asks seven questions and follows public CDC and UC IPM guidance.",
        gives: "What to do today, this week and after that, each step with its source.",
        built: REACT,
        shot: "/apps/mouse-control-planner.webp",
        alt: "Mouse Control Planner",
      }),
    ],
  },
  {
    site: site("Mystical Digits", {
      subject: "Numerology",
      who: "People curious about numerology",
      does: "Explains the traditions and shows how each number is worked out.",
      gives: "A reading to reflect on, and a plain statement that it predicts nothing.",
      built: WORDPRESS + ". 125 articles.",
      shot: "/sites/mysticaldigits.webp",
      alt: "Mystical Digits home page with a golden number wheel",
    }),
    apps: [
      app("Mystic Blueprint", {
        subject: "Numerology",
        who: "Readers who want their own numbers",
        does: "Works out six core numbers from a birth name and date.",
        gives: "A written reading and a PDF. A paid upgrade adds the full report.",
        built: REACT,
        shot: "/apps/mystic-blueprint.webp",
        alt: "Mystic Blueprint",
      }),
      app("Your Year", {
        subject: "Private journal",
        who: "Anyone who wants to see their life from above",
        does: "Draws every year as a field, with a lamp for each thing that happened.",
        gives: "A private journal that never leaves the phone.",
        built: PAGE + ". Data stays on the phone.",
        shot: "/apps/your-year.webp",
        alt: "Your Year with rows of years at night",
      }),
    ],
  },
  {
    site: site("Affiliate Marketing for Success", {
      subject: "Independent publishing",
      who: "People starting a small publishing business",
      does: "Teaches niche choice, search and earning, one step at a time.",
      gives: "A realistic plan, with the costs counted before the income.",
      built: WORDPRESS + ". 72 guides.",
      shot: "/sites/affiliatemarketingforsuccess.webp",
      alt: "Affiliate Marketing for Success home page with a painted lighthouse",
    }),
    apps: [
      app("Affiliate Toolkit", {
        subject: "Calculators and checkers",
        who: "Publishers planning or repairing a site",
        does: "Puts 17 free tools in one place: earnings, keywords, page checks, schema and more.",
        gives: "An answer from their own numbers. No sign-up.",
        built: "Plain JavaScript, running inside the WordPress site",
        shot: "/apps/affiliate-tools.webp",
        alt: "The list of free affiliate marketing tools",
      }),
      app("Affiliate Marketing 101", {
        subject: "Free course",
        who: "Complete beginners",
        does: "Teaches the subject in 12 short lessons, each with a question and a task.",
        gives: "Their own written plan by the last lesson.",
        built: PAGE,
        shot: "/apps/affiliate-101.webp",
        alt: "The twelve lessons of Affiliate Marketing 101",
      }),
      app("Content Planner", {
        subject: "Topic planning",
        who: "Writers planning a group of pages",
        does: "Turns one topic into a main page and 4 to 12 supporting pages.",
        gives: "The questions, parts and links for each page. Works with or without AI.",
        built: PAGE,
        shot: "/apps/content-planner.webp",
        alt: "Content Planner with one topic to plan",
      }),
    ],
  },
  {
    site: site("GearUpToGrow", {
      subject: "Focus and habits",
      who: "People who keep getting distracted",
      does: "Publishes practical methods for focus, habits, learning and rest.",
      gives: "One method to try this week.",
      built: WORDPRESS + ". 56 articles.",
      shot: "/sites/gearuptogrow.webp",
      alt: "Gear Up to Grow home page with a painted valley",
    }),
    apps: [
      app("GrowOS", {
        subject: "Daily planning",
        who: "Readers who want a method turned into a routine",
        does: "Runs a self-assessment and picks from ten guided protocols.",
        gives: "One task a day. A paid upgrade opens every protocol.",
        built: REACT,
        shot: "/apps/growos.webp",
        alt: "GrowOS start page",
      }),
    ],
  },
  {
    site: site("Efficient GPT Prompts", {
      subject: "Writing and AI prompts",
      who: "Writers, marketers and researchers who use AI",
      does: "Publishes creative writing prompts in 13 genres and structured AI workflows.",
      gives: "A prompt that already has a role, a task and limits.",
      built: WORDPRESS + ". More than 440 guides.",
      shot: "/sites/efficientgptprompts.webp",
      alt: "Efficient GPT Prompts home page with a painted fantasy city",
    }),
    apps: [
      app("PromptGrade", {
        subject: "Prompt evaluation",
        who: "Anyone who writes prompts for work",
        does: "Scores a prompt on eight dimensions with fixed rules, not with a model.",
        gives: "The reason for every point, and the same score for the same prompt.",
        built: REACT,
        shot: "/apps/promptgrade.webp",
        alt: "PromptGrade with a prompt to score",
      }),
    ],
  },
];

/** Two websites where the site itself is the tool. */
export const toolSites: NetworkItem[] = [
  site("OpenClaw Skills Hub", {
    subject: "Agent skills",
    who: "Developers installing skills for AI agents",
    does: "Tracks 1,000 widely downloaded skills, who published each one and what the scanners found.",
    gives: "The exact install command, for the publisher they meant.",
    built: "React and TypeScript, with a Supabase database",
    shot: "/sites/openclaw-skillshub.webp",
    alt: "OpenClaw Skills Hub home page comparing three publishers",
  }),
  site("ImageAlchemy", {
    subject: "Image compression",
    who: "Anyone with heavy pictures and private files",
    does: "Compresses and converts up to 200 pictures at a time, inside the browser.",
    gives: "Smaller files, side by side with the original. Nothing is uploaded.",
    built: "React, with the AVIF and JPEG encoders running in the browser",
    shot: "/sites/imagealchemy.webp",
    alt: "ImageAlchemy comparing an original picture with a smaller one",
  }),
];

export type Group = { title: string; note: string; apps: NetworkItem[] };

/** Apps that need no website around them. Each has its own address. */
export const groups: Group[] = [
  {
    title: "Travel",
    note: "Rules that change at a border or an airport",
    apps: [
      app("CabinVolt", {
        subject: "Air travel",
        who: "Travellers packing a power bank",
        does: "Checks it against 22 airlines’ limits and 19 recalled models.",
        gives: "Fly, don’t fly or ask, with the official page behind the answer.",
        built: START,
        shot: "/apps/cabin-volt.webp",
        alt: "CabinVolt power bank checker",
      }),
      app("Borderwise", {
        subject: "Rental cars abroad",
        who: "Drivers renting a car for more than one country",
        does: "Compares cross-border rules, fees and papers for 7 brands on more than 570 routes.",
        gives: "Whether the car may cross, and what to ask for at the desk.",
        built: START,
        shot: "/apps/borderwise.webp",
        alt: "Borderwise asking: can your rental car cross the border?",
      }),
      app("BorderCover Atlas", {
        subject: "Insurance research",
        who: "Drivers taking their own car abroad",
        does: "Compares published overseas cover, trip limits and transit conditions.",
        gives: "Each condition, traced to the document it comes from.",
        built: START,
        shot: "/apps/border-cover.webp",
        alt: "BorderCover Atlas",
      }),
      app("Roadmuse", {
        subject: "Route preview",
        who: "Drivers and riders planning a road they don’t know",
        does: "Draws the real road in 3D from the driver’s seat, with street photographs where they exist.",
        gives: "A look at the road before the trip, by car, scooter or bicycle.",
        built: "React and TypeScript with open map data, on GitHub Pages",
        shot: "/apps/roadmuse.webp",
        alt: "Roadmuse with an orange car on a coast road",
      }),
    ],
  },
  {
    title: "Money and rights",
    note: "Decisions where the small print matters",
    apps: [
      app("TenderAtlas", {
        subject: "Public procurement",
        who: "Small firms looking for public contracts",
        does: "Gathers open tenders from official European, UK, US and World Bank sources.",
        gives: "One search instead of many registers, with a link to the publisher.",
        built: START + ", with a search database",
        shot: "/apps/tender-atlas.webp",
        alt: "TenderAtlas list of public tenders",
      }),
      app("SolarPayback", {
        subject: "Rooftop solar",
        who: "Homeowners holding a solar quote",
        does: "Combines the EU’s PVGIS sunlight data with their quote and bill.",
        gives: "The year the panels pay for themselves, and the sums behind it.",
        built: START,
        shot: "/apps/solar-payback.webp",
        alt: "SolarPayback calculator",
      }),
      app("BuyOnce", {
        subject: "Smart devices",
        who: "Buyers of doorbells, cameras and smart rings",
        does: "Records what 21 devices still do after the subscription ends.",
        gives: "What they really own, with the gaps in the evidence marked.",
        built: START,
        shot: "/apps/buy-once.webp",
        alt: "BuyOnce comparing smart devices",
      }),
      app("Fix or Refund?", {
        subject: "Consumer rights",
        who: "Anyone in the EU with a broken purchase",
        does: "Applies the EU’s two-year legal guarantee to their case.",
        gives: "Their likely options and a draft letter to the seller.",
        built: START,
        shot: "/apps/fix-or-refund.webp",
        alt: "Fix or Refund consumer rights checker",
      }),
      app("Offramp", {
        subject: "Subscriptions",
        who: "People trying to cancel something",
        does: "Collects the official cancellation steps in 49 guides.",
        gives: "The steps for the way they signed up. No login needed.",
        built: START,
        shot: "/apps/offramp.webp",
        alt: "Offramp list of cancellation guides",
      }),
    ],
  },
  {
    title: "Home and making",
    note: "Jobs around the house",
    apps: [
      app("Pithami", {
        subject: "Room planning",
        who: "People about to move a sofa",
        does: "Takes the room’s measurements, or helps measure it with a phone, and lays it out in 2D and 3D.",
        gives: "What fits, what blocks the door and what to try instead.",
        built: PAGE,
        shot: "/apps/pithami.webp",
        alt: "Pithami with a furnished room seen from above",
      }),
      app("Plaka", {
        subject: "3D printing",
        who: "Printer owners who don’t use CAD",
        does: "Turns their measurements into a pot, box, hook or other part.",
        gives: "A 3MF file ready to open in the printer’s own program.",
        built: PAGE,
        shot: "/apps/plaka.webp",
        alt: "Plaka with a design to print",
      }),
      app("Stain Solver", {
        subject: "Textile care",
        who: "Anyone who just spilled something",
        does: "Asks for the spill and the fabric.",
        gives: "The first thing to do, before washing makes it worse.",
        built: "Plain JavaScript, no framework",
        shot: "/apps/stain-solver.webp",
        alt: "Stain Solver with spills to choose from",
      }),
      app("Check The Tag", {
        subject: "Laundry labels",
        who: "People holding a label they can’t read",
        does: "Decodes 78 care symbols from the ISO and US systems.",
        gives: "One clear washing instruction and what would ruin the garment.",
        built: START,
        shot: "/apps/check-the-tag.webp",
        alt: "Check The Tag with laundry symbols",
      }),
      app("Homeswitch", {
        subject: "Home internet",
        who: "Parents, and anyone who wants a quiet dinner",
        does: "Shows who is on the home Wi-Fi and cuts the internet for any device.",
        gives: "One switch for the house. It runs on their own computer.",
        built: "Node.js without dependencies, and a page in the browser",
        shot: "/apps/homeswitch.webp",
        alt: "Homeswitch with a painted house and its devices",
      }),
    ],
  },
  {
    title: "AI and software",
    note: "Choosing and controlling digital tools",
    apps: [
      app("Best at What", {
        subject: "AI model comparison",
        who: "Anyone choosing an AI model",
        does: "Compares 20 models on independent tests and prices.",
        gives: "The right one for the job and what it would cost them.",
        built: PAGE,
        shot: "/apps/best-at-what.webp",
        alt: "Best at What with AI models shown as balls, larger for a higher score",
      }),
      app("Signalroom", {
        subject: "Status monitoring",
        who: "Developers wondering if it’s them or the service",
        does: "Reads the official status of 140 services in one place.",
        gives: "What is down, and the provider’s own report.",
        built: START,
        shot: "/apps/signalroom.webp",
        alt: "Signalroom status board",
      }),
      app("STOP THAT!", {
        subject: "Digital privacy",
        who: "People tired of pop-ups and autoplay",
        does: "Finds the setting that controls each annoyance.",
        gives: "The official steps, and an honest note when there are none.",
        built: START,
        shot: "/apps/stop-that.webp",
        alt: "STOP THAT! with a list of annoyances",
      }),
      app("QuizForge AI", {
        subject: "Publishing tools",
        who: "Editors who want a quiz from an article",
        does: "Imports the article and drafts the questions with a model.",
        gives: "A quiz to review, edit and export. A person publishes it.",
        built: REACT + ", with a Supabase database",
        shot: "/apps/quizforge.webp",
        alt: "QuizForge AI turning an article into a quiz",
      }),
    ],
  },
];

export type Program = NetworkItem & {
  watches: string;
  decides: string;
  /** What keeps it from doing harm: the point where a person decides, or the way back. */
  stops: string;
  /** False when it does not work on the eight websites. */
  sites: boolean;
  /** One word for the small sign beside the name. */
  sign: "find" | "read" | "link" | "offer" | "control";
};

const program = (p: Omit<Program, "id" | "kind" | "who" | "does" | "gives">): Program => ({
  ...p,
  id: slug(p.name),
  kind: "Program",
  who: "Me, as the publisher of the sites",
  does: p.decides,
  gives: p.stops,
});

export const programs: Program[] = [
  program({
    name: "Index Engine",
    subject: "Can search engines find it?",
    sign: "find",
    watches: "Every address the sites publish, and what Google and Bing say about it.",
    decides: "Names the reason a page is missing from search and ranks the repairs.",
    stops: "No page is retired until I approve it.",
    built: "Python, with a private dashboard on Cloudflare",
    repo: "https://github.com/douphealth/index-engine",
    caseStudy: "index-engine",
    sites: true,
  }),
  program({
    name: "AEO Engine",
    subject: "Can an AI assistant read it?",
    sign: "read",
    watches: "Whether AI crawlers can open each page, and how directly the page answers.",
    decides: "Makes small, safe repairs, then checks them on the live page.",
    stops: "Anything larger goes on a short list for me.",
    built: "Python, on a daily schedule",
    sites: true,
  }),
  program({
    name: "Amazon Engine",
    subject: "Are the product links right?",
    sign: "link",
    watches: "Every product link: missing, wrong, dead or without its disclosure.",
    decides: "Places real products and checks each product box again every day.",
    stops: "Every change is backed up and can be undone from its dashboard.",
    built: "Python, on a daily schedule",
    sites: true,
  }),
  program({
    name: "Sales Engine",
    subject: "Who needs a website?",
    sign: "offer",
    watches: "Local businesses in one area and trade that have no working website.",
    decides: "Builds a preview site for each one and drafts the offer.",
    stops: "It starts in practice mode. Nothing is sent until I turn that off.",
    built: "Python, with a web interface",
    sites: false,
  }),
  program({
    name: "Control room",
    subject: "What is everything doing?",
    sign: "control",
    watches: "What each program did, on which site, and where two of them overlap.",
    decides: "Puts the decisions that need me in one list.",
    stops: "Stopping or restarting a program is always my call.",
    built: "React and TypeScript, private",
    sites: true,
  }),
];

export const allSites = [...families.map((f) => f.site), ...toolSites];
export const allApps = [...families.flatMap((f) => f.apps), ...groups.flatMap((g) => g.apps)];
export const everything: NetworkItem[] = [...allSites, ...allApps, ...programs];
export const byName = (name: string) => everything.find((item) => item.name === name)!;

/** The small version of a picture, 320 × 180, for lists. */
export const thumb = (item: NetworkItem) =>
  item.shot?.src.replace(/^\/(apps|sites)\//, "/thumbs/") ?? "";

/** Which website an app was made for, if any. */
export const homeOf = (item: NetworkItem) =>
  families.find((family) => family.apps.includes(item))?.site;

/** One real question, followed from the article to the app to the program behind it. */
export type Journey = {
  question: string;
  site: string;
  siteText: string;
  app: string;
  appText: string;
  program: string;
  checks: string[];
};
export const journeys: Journey[] = [
  {
    question: "Which running shoes should I buy?",
    site: "GearUpToFit",
    siteText:
      "The guides explain what separates one shoe from another. Every reader gets the same page.",
    app: "Shoe Finder",
    appText:
      "Ten questions later, this reader has one pair to try, the reasons and what would change them.",
    program: "Amazon Engine",
    checks: [
      "The link opens the right product",
      "The product is still sold",
      "The page says it earns from the link",
      "Each change can be undone",
    ],
  },
  {
    question: "Does this plant need water today?",
    site: "Plantastic Haven",
    siteText:
      "The guide says how the plant likes to live. It can’t see the pot, the window or the season.",
    app: "Topsoil",
    appText:
      "It learns how fast that one pot dries, so today’s answer is about today, in this home.",
    program: "AEO Engine",
    checks: [
      "AI crawlers can open the page",
      "The answer comes near the top",
      "Links lead somewhere that exists",
      "Bigger edits wait for me",
    ],
  },
  {
    question: "What do I do about the mouse in the kitchen?",
    site: "Mice Gone Guide",
    siteText:
      "Thirty guides cover signs, traps, cleaning and gaps. At night, nobody wants to read thirty guides.",
    app: "Mouse Control Planner",
    appText: "Seven questions give an order of work: today, this week and after, with the sources.",
    program: "Index Engine",
    checks: [
      "Google and Bing know the page",
      "If not, the reason has a name",
      "The repairs are in order of value",
      "No page is retired without me",
    ],
  },
];

/** How I decide what to build. Each rule names the projects that show it. */
export const rules: { title: string; text: string; seen: string[] }[] = [
  {
    title: "Start with a job someone does by hand",
    text: "Comparing two labels, reading a border rule, finding out why a page vanished. If it is slow and it repeats, it is worth building.",
    seen: ["FoodScan", "Borderwise", "Index Engine"],
  },
  {
    title: "Use rules where the answer must repeat",
    text: "A score, a limit or a legal deadline comes from fixed rules. A model drafts text, and a person reads it before it goes out.",
    seen: ["PromptGrade", "CabinVolt", "QuizForge AI"],
  },
  {
    title: "Show where the answer comes from",
    text: "The source, its date and what is still unknown sit next to the answer. A gap is shown as a gap.",
    seen: ["Best at What", "Fix or Refund?", "BuyOnce"],
  },
  {
    title: "Ask for as little as possible",
    text: "Where an app can work without an account, it does. What you type stays on your own device.",
    seen: ["Topsoil", "Kind Tide", "ImageAlchemy"],
  },
];

/** Where the websites, apps and programs run. */
export const runs: { place: string; what: string }[] = [
  {
    place: "WordPress",
    what: "Eight content sites, each with its own design, calculators and checks written for it.",
  },
  {
    place: "Cloudflare",
    what: "Almost every app, served close to the visitor. There is no server for me to look after.",
  },
  {
    place: "GitHub",
    what: "The code, its tests, and the daily timetable of the AEO and Amazon engines.",
  },
  {
    place: "My own computer",
    what: "Index Engine works from here, so its passwords never leave the house.",
  },
];

/** What visitors can use today. Each figure can be counted on the page it links to. */
export const counted: { figure: string; text: string; item: string }[] = [
  { figure: "88", text: "fitness watches, compared side by side", item: "Watch Match" },
  { figure: "570+", text: "routes checked for rental-car border rules", item: "Borderwise" },
  { figure: "140", text: "online services with their official status", item: "Signalroom" },
  {
    figure: "440+",
    text: "writing and AI prompt guides, free to read",
    item: "Efficient GPT Prompts",
  },
  { figure: "84", text: "measured recipes, matched to the food at home", item: "The Daily Table" },
  { figure: "78", text: "laundry symbols in plain words", item: "Check The Tag" },
  { figure: "49", text: "official ways to cancel a subscription", item: "Offramp" },
  { figure: "20", text: "AI models on independent tests and price", item: "Best at What" },
];
