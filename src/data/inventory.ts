// Public repositories and pages.dev builds. Every link was opened on 31 Dec 2026.
// Private and internal tools are left out on purpose.
export type Repo = { name: string; url: string; owner: string };
export type PagesProject = { name: string; url: string };

export const repoClusters = [
  "AI, prompts & agents",
  "Apps & decision tools",
  "Websites",
  "SEO, WordPress & automation",
] as const;
export type RepoCluster = (typeof repoClusters)[number];

export const pagesClusters = ["Apps & tools", "Website previews", "SEO & WordPress tools"] as const;
export type PagesCluster = (typeof pagesClusters)[number];

/** Sorts a repository into a group by its name and address. */
export function classifyRepo(repo: Repo): RepoCluster {
  const key = `${repo.name} ${repo.url}`.toLowerCase();
  if (
    /prompt|quiz|claw|hermes|goal-forge|social-media-co-pilot|neurolinker|amzpilot|basic-app-canvas/.test(
      key,
    )
  ) {
    return "AI, prompts & agents";
  }
  if (
    /signal-room|stain-solver|tender-atlas|solar-payback|check-the-tag|stop-that|cabin-volt|buy-once|fix-or-refund|border-cover|offramp|foodscan|daily-table|family-nutrition|frenchie-care|runmatch|body-recomp|mystic-blueprint|pithami|mice-solver|grow-stack|plantastic-haven-pro|wrist-wonderland|nutri-match|spiritual-calculators|form-beauty|image-alchemy/.test(
      key,
    )
  ) {
    return "Apps & decision tools";
  }
  if (
    /\/(gearuptofit|gearuptofit-homepage|alexios-portfolio|affiliatemarketingforsuccess|affiliatemarketingforsuccess-app|mystical-digits|frenchyfab|micegoneguide|gearuptogrow|plantastichaven|efficientgptprompts-emergency-home)$/.test(
      repo.url.toLowerCase(),
    )
  ) {
    return "Websites";
  }
  return "SEO, WordPress & automation";
}

/** Sorts a pages.dev build into a group by its name and address. */
export function classifyPagesProject(project: PagesProject): PagesCluster {
  const key = `${project.name} ${project.url}`.toLowerCase();
  if (/amzwp|sota-god-mode|page-perfector/.test(key)) {
    return "SEO & WordPress tools";
  }
  if (
    /\/(micegoneguide|frenchyfab|affiliatemarketingforsuccess|gearuptofit|plantastichaven|gearuptogrow|alexandra-portfolio-4fl)\.pages\.dev/.test(
      key,
    )
  ) {
    return "Website previews";
  }
  return "Apps & tools";
}

export function getRepoSlug(url: string): string {
  try {
    const parts = new URL(url).pathname.split("/").filter(Boolean);
    return parts.slice(0, 2).join("/");
  } catch {
    return url;
  }
}

/**
 * The name of a tool without its version ending, so “sota-god-mode-005” and
 * “sota-god-mode-014-love” count as one tool with two versions.
 */
export function familyOf(url: string): string {
  const { hostname, pathname } = new URL(url);
  let slug = (hostname.endsWith(".pages.dev") ? hostname.split(".")[0]! : pathname.split("/")[2]!)
    .toLowerCase()
    .replace(/^new(?=amzwp)/, "");
  for (let before = ""; before !== slug;) {
    before = slug;
    slug = slug.replace(/-(?:\d+|love|lovable|test|[0-9a-f]{8})$/, "");
  }
  return slug;
}

export const repos: Repo[] = [
  {
    name: "Pithami",
    url: "https://github.com/douphealth/pithami",
    owner: "douphealth",
  },
  {
    name: "Alexios Portfolio",
    url: "https://github.com/douphealth/alexios-portfolio",
    owner: "douphealth",
  },
  {
    name: "Signalroom",
    url: "https://github.com/douphealth/signal-room",
    owner: "douphealth",
  },
  {
    name: "Stain Solver",
    url: "https://github.com/douphealth/stain-solver",
    owner: "douphealth",
  },
  {
    name: "TenderAtlas",
    url: "https://github.com/douphealth/tender-atlas",
    owner: "douphealth",
  },
  {
    name: "SolarPayback",
    url: "https://github.com/douphealth/solar-payback",
    owner: "douphealth",
  },
  {
    name: "Check The Tag",
    url: "https://github.com/douphealth/check-the-tag",
    owner: "douphealth",
  },
  {
    name: "STOP THAT!",
    url: "https://github.com/douphealth/stop-that",
    owner: "douphealth",
  },
  {
    name: "CabinVolt",
    url: "https://github.com/douphealth/cabin-volt",
    owner: "douphealth",
  },
  {
    name: "BuyOnce",
    url: "https://github.com/douphealth/buy-once",
    owner: "douphealth",
  },
  {
    name: "Fix or Refund?",
    url: "https://github.com/douphealth/fix-or-refund",
    owner: "douphealth",
  },
  {
    name: "BorderCover Atlas",
    url: "https://github.com/douphealth/border-cover",
    owner: "douphealth",
  },
  {
    name: "Offramp",
    url: "https://github.com/douphealth/offramp",
    owner: "douphealth",
  },
  {
    name: "AmzWP 001",
    url: "https://github.com/douphealth/AmzWP-001",
    owner: "douphealth",
  },
  {
    name: "AI SEO Orchestrator 001",
    url: "https://github.com/douphealth/ai-seo-orchestrator-001",
    owner: "douphealth",
  },
  {
    name: "AmzWP 004",
    url: "https://github.com/douphealth/AmzWP-004",
    owner: "douphealth",
  },
  {
    name: "Image Alchemy Pro",
    url: "https://github.com/douphealth/image-alchemy-pro",
    owner: "douphealth",
  },
  {
    name: "SOTA God Mode 014 Love",
    url: "https://github.com/douphealth/sota-god-mode-014-love",
    owner: "douphealth",
  },
  {
    name: "AmzWP 006 Love",
    url: "https://github.com/douphealth/AmzWP-006-love",
    owner: "douphealth",
  },
  {
    name: "AI SEO Orchestrator 001 Love",
    url: "https://github.com/douphealth/ai-seo-orchestrator-001-love",
    owner: "douphealth",
  },
  {
    name: "WP Quiz Forge Love",
    url: "https://github.com/douphealth/wp-quiz-forge-love",
    owner: "douphealth",
  },
  {
    name: "Goal Forge AI Love",
    url: "https://github.com/douphealth/goal-forge-ai-love",
    owner: "douphealth",
  },
  {
    name: "WP HTML Snippet Love",
    url: "https://github.com/douphealth/wp-html-snippet-love",
    owner: "douphealth",
  },
  {
    name: "Social Media Co Pilot Love",
    url: "https://github.com/douphealth/social-media-co-pilot-love",
    owner: "douphealth",
  },
  {
    name: "Internal Link Auto Love",
    url: "https://github.com/douphealth/internal-link-auto-love",
    owner: "douphealth",
  },
  {
    name: "AmzWP 006 Lovable",
    url: "https://github.com/douphealth/AmzWP-006-lovable",
    owner: "douphealth",
  },
  {
    name: "Claw Skills Hub",
    url: "https://github.com/douphealth/claw-skills-hub",
    owner: "douphealth",
  },
  {
    name: "OpenClaw Config",
    url: "https://github.com/douphealth/openclaw-config",
    owner: "douphealth",
  },
  {
    name: "OpenClaw Config 001",
    url: "https://github.com/douphealth/openclaw-config-001",
    owner: "douphealth",
  },
  {
    name: "GearUpToFit",
    url: "https://github.com/douphealth/gearuptofit",
    owner: "douphealth",
  },
  {
    name: "Affiliate Marketing for Success",
    url: "https://github.com/douphealth/affiliatemarketingforsuccess",
    owner: "douphealth",
  },
  {
    name: "Mystical Digits",
    url: "https://github.com/douphealth/mystical-digits",
    owner: "douphealth",
  },
  {
    name: "FrenchyFab",
    url: "https://github.com/douphealth/frenchyfab",
    owner: "douphealth",
  },
  {
    name: "Mice Gone Guide",
    url: "https://github.com/douphealth/micegoneguide",
    owner: "douphealth",
  },
  {
    name: "GearUpToGrow",
    url: "https://github.com/douphealth/gearuptogrow",
    owner: "douphealth",
  },
  {
    name: "Plantastic Haven",
    url: "https://github.com/douphealth/plantastichaven",
    owner: "douphealth",
  },
  {
    name: "Quiz Forge AI Pro",
    url: "https://github.com/douphealth/quiz-forge-ai-pro",
    owner: "douphealth",
  },
  {
    name: "Internal Link Automation",
    url: "https://github.com/douphealth/internal-link-automation",
    owner: "douphealth",
  },
  {
    name: "Frenchie Care Compass",
    url: "https://github.com/douphealth/frenchie-care-compass",
    owner: "douphealth",
  },
  {
    name: "GearUpToFit RunMatch AI Buddy",
    url: "https://github.com/douphealth/gearuptofit-runmatch-ai-buddy",
    owner: "douphealth",
  },
  {
    name: "GearUpToFit Body Recomp OS Guru",
    url: "https://github.com/douphealth/gearuptofit-body-recomp-os-guru",
    owner: "douphealth",
  },
  {
    name: "Mystic Blueprint Maker",
    url: "https://github.com/douphealth/mystic-blueprint-maker",
    owner: "douphealth",
  },
  {
    name: "Mice Solver Pro",
    url: "https://github.com/douphealth/mice-solver-pro",
    owner: "douphealth",
  },
  {
    name: "Neural Prompt Coach",
    url: "https://github.com/douphealth/neural-prompt-coach",
    owner: "douphealth",
  },
  {
    name: "Grow Stack Engine",
    url: "https://github.com/douphealth/grow-stack-engine",
    owner: "douphealth",
  },
  {
    name: "Plantastic Haven Pro",
    url: "https://github.com/douphealth/plantastic-haven-pro",
    owner: "douphealth",
  },
  {
    name: "Lovable2WP",
    url: "https://github.com/douphealth/Lovable2WP",
    owner: "douphealth",
  },
  {
    name: "RunMatch AI Buddy",
    url: "https://github.com/douphealth/runmatch-ai-buddy",
    owner: "douphealth",
  },
  {
    name: "Body Recomp OS Guru",
    url: "https://github.com/douphealth/body-recomp-os-guru",
    owner: "douphealth",
  },
  {
    name: "ImageAlchemy — Creative Image Studio",
    url: "https://github.com/douphealth/form-beauty-studio",
    owner: "douphealth",
  },
  {
    name: "GrowStack — Planning Engine",
    url: "https://github.com/douphealth/grow-stack-engine-945df4aa",
    owner: "douphealth",
  },
  {
    name: "Plantastic Haven — Pro Care",
    url: "https://github.com/douphealth/plantastic-haven-pro-8e23ae56",
    owner: "douphealth",
  },
  {
    name: "Claw Compass",
    url: "https://github.com/douphealth/claw-compass",
    owner: "douphealth",
  },
  {
    name: "Amazon Product Box",
    url: "https://github.com/douphealth/amazon-product-box",
    owner: "douphealth",
  },
  {
    name: "Edit Ace Engine",
    url: "https://github.com/douphealth/edit-ace-engine",
    owner: "douphealth",
  },
  {
    name: "Surgical SEO Suite",
    url: "https://github.com/douphealth/surgical-seo-suite",
    owner: "douphealth",
  },
  {
    name: "Sublime Cherish Zenith",
    url: "https://github.com/douphealth/sublime-cherish-zenith",
    owner: "douphealth",
  },
  {
    name: "Wise Scribe Engine",
    url: "https://github.com/douphealth/wise-scribe-engine",
    owner: "douphealth",
  },
  {
    name: "SOTA God Mode 003 Love",
    url: "https://github.com/douphealth/sota-god-mode-003-love",
    owner: "douphealth",
  },
  {
    name: "New AmzWP 006 Lovable",
    url: "https://github.com/douphealth/newAmzWP-006-lovable",
    owner: "douphealth",
  },
  {
    name: "Efficient GPT Prompts Emergency Home",
    url: "https://github.com/douphealth/efficientgptprompts-emergency-home",
    owner: "douphealth",
  },
  {
    name: "RunMatch AI Buddy",
    url: "https://github.com/douphealth/runmatch-ai-buddy-c4c42964",
    owner: "douphealth",
  },
  {
    name: "GearUpToFit Homepage",
    url: "https://github.com/douphealth/gearuptofit-homepage",
    owner: "douphealth",
  },
  {
    name: "GrowthScribe OS",
    url: "https://github.com/douphealth/growthscribe-os",
    owner: "douphealth",
  },
  {
    name: "AmzWP",
    url: "https://github.com/douphealth/AmzWP",
    owner: "douphealth",
  },
  {
    name: "Wrist Wonderland Hub",
    url: "https://github.com/douphealth/wrist-wonderland-hub",
    owner: "douphealth",
  },
  {
    name: "Body Recomp OS Guru",
    url: "https://github.com/douphealth/body-recomp-os-guru-7c1356da",
    owner: "douphealth",
  },
  {
    name: "Nutri Match Wiz",
    url: "https://github.com/douphealth/nutri-match-wiz",
    owner: "douphealth",
  },
  {
    name: "Wise Scribe Engine",
    url: "https://github.com/douphealth/wise-scribe-engine-d79d3d82",
    owner: "douphealth",
  },
  {
    name: "GrowthScribe OS 1",
    url: "https://github.com/douphealth/growthscribe-os-1",
    owner: "douphealth",
  },
  {
    name: "Hermes Agent",
    url: "https://github.com/douphealth/hermes-agent",
    owner: "douphealth",
  },
  {
    name: "RunMatch AI Buddy",
    url: "https://github.com/douphealth/runmatch-ai-buddy-1282c193",
    owner: "douphealth",
  },
  {
    name: "Affiliate Marketing for Success App",
    url: "https://github.com/douphealth/affiliatemarketingforsuccess-app",
    owner: "douphealth",
  },
  {
    name: "Basic App Canvas",
    url: "https://github.com/douphealth/basic-app-canvas",
    owner: "douphealth",
  },
  {
    name: "Traffic Growth Engine",
    url: "https://github.com/douphealth/traffic-growth-engine",
    owner: "douphealth",
  },
  {
    name: "Family Nutrition OS",
    url: "https://github.com/douphealth/family-nutrition-os",
    owner: "douphealth",
  },
  {
    name: "Alexios Hermes Control Plane",
    url: "https://github.com/douphealth/alexios-hermes-control-plane",
    owner: "douphealth",
  },
  {
    name: "Open FoodScan — Food Intelligence",
    url: "https://github.com/douphealth/foodscan",
    owner: "douphealth",
  },
  {
    name: "Awesome Spiritual Calculators",
    url: "https://github.com/douphealth/awesome-spiritual-calculators",
    owner: "douphealth",
  },
  {
    name: "Daily Table Nutrition",
    url: "https://github.com/douphealth/daily-table-nutrition",
    owner: "douphealth",
  },
  {
    name: "Index Engine — Search Indexation",
    url: "https://github.com/douphealth/index-engine",
    owner: "douphealth",
  },
  {
    name: "NeuroLinker AI",
    url: "https://github.com/papalexios001-wq/neurolinker-ai",
    owner: "papalexios001-wq",
  },
  {
    name: "AmzPilot AI",
    url: "https://github.com/papalexios001-wq/amzpilot-ai",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test 01",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test-01",
    owner: "papalexios001-wq",
  },
  {
    name: "Sitemap Indexer Pro",
    url: "https://github.com/papalexios001-wq/sitemap-indexer-pro",
    owner: "papalexios001-wq",
  },
  {
    name: "NeuralMesh SEO",
    url: "https://github.com/papalexios001-wq/neuralmesh-seo",
    owner: "papalexios001-wq",
  },
  {
    name: "SEO Orchestrator",
    url: "https://github.com/papalexios001-wq/seo-orchestrator",
    owner: "papalexios001-wq",
  },
  {
    name: "WP HTML Snippet",
    url: "https://github.com/papalexios001-wq/wp-html-snippet",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Quiz Forge",
    url: "https://github.com/papalexios001-wq/wp-quiz-forge",
    owner: "papalexios001-wq",
  },
  {
    name: "Social Media Co Pilot",
    url: "https://github.com/papalexios001-wq/social-media-co-pilot",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode",
    url: "https://github.com/papalexios001-wq/sota-god-mode",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode Antigravity",
    url: "https://github.com/papalexios001-wq/sota-god-mode-antigravity",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test 03",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test-03",
    owner: "papalexios001-wq",
  },
  {
    name: "Page Perfector",
    url: "https://github.com/papalexios001-wq/page-perfector",
    owner: "papalexios001-wq",
  },
  {
    name: "Page Perfector 001",
    url: "https://github.com/papalexios001-wq/page-perfector-001",
    owner: "papalexios001-wq",
  },
  {
    name: "Page Perfector 002",
    url: "https://github.com/papalexios001-wq/page-perfector-002",
    owner: "papalexios001-wq",
  },
  {
    name: "AI SEO Orchestrator",
    url: "https://github.com/papalexios001-wq/ai-seo-orchestrator",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test 02",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test-02",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode Antigravity 001",
    url: "https://github.com/papalexios001-wq/sota-god-mode-antigravity-001",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test 04",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test-04",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test 05",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test-05",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Optimizer Pro Test 06",
    url: "https://github.com/papalexios001-wq/wp-optimizer-pro-test-06",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode Antigravity 002",
    url: "https://github.com/papalexios001-wq/sota-god-mode-antigravity-002",
    owner: "papalexios001-wq",
  },
  {
    name: "WP Content Optimizer Pro",
    url: "https://github.com/papalexios001-wq/wp-content-optimizer-pro",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode Antigravity 003",
    url: "https://github.com/papalexios001-wq/sota-god-mode-antigravity-003",
    owner: "papalexios001-wq",
  },
  {
    name: "AmzWP Automator",
    url: "https://github.com/papalexios001-wq/AmzWP-Automator",
    owner: "papalexios001-wq",
  },
  {
    name: "AmzWP Automator 001",
    url: "https://github.com/papalexios001-wq/AmzWP-Automator-001",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode 005",
    url: "https://github.com/papalexios001-wq/sota-god-mode-005",
    owner: "papalexios001-wq",
  },
  {
    name: "SOTA God Mode 006",
    url: "https://github.com/papalexios001-wq/sota-god-mode-006",
    owner: "papalexios001-wq",
  },
  {
    name: "Internal Link Auto",
    url: "https://github.com/papalexios001-wq/internal-link-auto",
    owner: "papalexios001-wq",
  },
];
export const pagesProjects: PagesProject[] = [
  {
    name: "RunMatch",
    url: "https://runmatch.gearup-flow-master.pages.dev/",
  },
  {
    name: "ImageAlchemy — Creative Image Studio",
    url: "https://form-beauty-studio.pages.dev/",
  },
  {
    name: "Food Scan",
    url: "https://food-scan-6fo.pages.dev/",
  },
  {
    name: "Daily Table Nutrition",
    url: "https://daily-table-nutrition.pages.dev/",
  },
  {
    name: "Plantastic Haven — Pro Care",
    url: "https://plantastic-haven-pro-8e23ae56.pages.dev/",
  },
  {
    name: "GrowStack — Planning Engine",
    url: "https://grow-stack-engine-945df4aa.pages.dev/",
  },
  {
    name: "Neural Prompt Coach",
    url: "https://neural-prompt-coach.pages.dev/",
  },
  {
    name: "Mystic Blueprint Maker",
    url: "https://mystic-blueprint-maker.pages.dev/",
  },
  {
    name: "Frenchie Care Compass",
    url: "https://frenchie-care-compass.pages.dev/",
  },
  {
    name: "Mice Solver Pro",
    url: "https://mice-solver-pro.pages.dev/",
  },
  {
    name: "Alexandra Portfolio",
    url: "https://alexandra-portfolio-4fl.pages.dev/",
  },
  {
    name: "Mice Gone Guide",
    url: "https://micegoneguide.pages.dev/",
  },
  {
    name: "Affiliate Marketing for Success App",
    url: "https://affiliatemarketingforsuccess-app.pages.dev/",
  },
  {
    name: "SOTA God Mode 003 Love",
    url: "https://sota-god-mode-003-love.pages.dev/",
  },
  {
    name: "Body Recomp OS Guru",
    url: "https://body-recomp-os-guru.pages.dev/",
  },
  {
    name: "FrenchyFab",
    url: "https://frenchyfab.pages.dev/",
  },
  {
    name: "RunMatch AI Buddy",
    url: "https://runmatch-ai-buddy.pages.dev/",
  },
  {
    name: "AmzWP 006 Love",
    url: "https://amzwp-006-love.pages.dev/",
  },
  {
    name: "Affiliate Marketing for Success",
    url: "https://affiliatemarketingforsuccess.pages.dev/",
  },
  {
    name: "GearUpToFit",
    url: "https://gearuptofit.pages.dev/",
  },
  {
    name: "Plantastic Haven",
    url: "https://plantastichaven.pages.dev/",
  },
  {
    name: "GearUpToGrow",
    url: "https://gearuptogrow.pages.dev/",
  },
  {
    name: "AmzWP 006 Lovable",
    url: "https://amzwp-006-lovable.pages.dev/",
  },
  {
    name: "SOTA God Mode 014",
    url: "https://sota-god-mode-014.pages.dev/",
  },
  {
    name: "AmzWP Automator",
    url: "https://amzwp-automator.pages.dev/",
  },
  {
    name: "AmzWP 006",
    url: "https://amzwp-006.pages.dev/",
  },
  {
    name: "SOTA God Mode 013",
    url: "https://sota-god-mode-013.pages.dev/",
  },
  {
    name: "SOTA God Mode 012",
    url: "https://sota-god-mode-012.pages.dev/",
  },
  {
    name: "SOTA God Mode 011",
    url: "https://sota-god-mode-011.pages.dev/",
  },
  {
    name: "AI Image Engine",
    url: "https://ai-image-engine.pages.dev/",
  },
  {
    name: "AmzWP 005",
    url: "https://amzwp-005.pages.dev/",
  },
  {
    name: "SOTA God Mode 010",
    url: "https://sota-god-mode-010.pages.dev/",
  },
  {
    name: "SOTA God Mode 009",
    url: "https://sota-god-mode-009.pages.dev/",
  },
  {
    name: "SOTA God Mode 008",
    url: "https://sota-god-mode-008.pages.dev/",
  },
  {
    name: "SOTA God Mode 007",
    url: "https://sota-god-mode-007.pages.dev/",
  },
  {
    name: "SOTA God Mode 006",
    url: "https://sota-god-mode-006.pages.dev/",
  },
  {
    name: "SOTA God Mode 005",
    url: "https://sota-god-mode-005.pages.dev/",
  },
  {
    name: "AmzWP 004",
    url: "https://amzwp-004.pages.dev/",
  },
  {
    name: "AmzWP 003",
    url: "https://amzwp-003.pages.dev/",
  },
  {
    name: "AmzWP 002",
    url: "https://amzwp-002.pages.dev/",
  },
  {
    name: "SOTA God Mode 003",
    url: "https://sota-god-mode-003.pages.dev/",
  },
  {
    name: "SOTA God Mode Antigravity 003",
    url: "https://sota-god-mode-antigravity-003.pages.dev/",
  },
  {
    name: "AmzWP 001",
    url: "https://amzwp-001.pages.dev/",
  },
  {
    name: "AmzWP Automator 001",
    url: "https://amzwp-automator-001.pages.dev/",
  },
  {
    name: "SOTA God Mode Antigravity 002",
    url: "https://sota-god-mode-antigravity-002.pages.dev/",
  },
  {
    name: "Page Perfector",
    url: "https://page-perfector.pages.dev/",
  },
  {
    name: "ImageForge",
    url: "https://imageforge.pages.dev/",
  },
];
