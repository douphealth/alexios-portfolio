/**
 * What a client can ask for. Every service names projects of network.ts that show it, so nothing is
 * offered here without a working example. No results, prices or rankings are promised.
 */
export type Service = {
  id: string;
  title: string;
  text: string;
  /** Names of projects in network.ts. The first one gets the large picture. */
  proof: [string, string, string];
  /** The first line of the enquiry when someone asks about this service. */
  ask: string;
};

export const services: Service[] = [
  {
    id: "website",
    title: "A website people can use",
    text: "I plan it, write it, design it and build it, on WordPress or on its own. Visitors find the answer they came for, on a phone too.",
    proof: ["GearUpToFit", "Plantastic Haven", "FrenchyFab"],
    ask: "I’d like a website for ",
  },
  {
    id: "app",
    title: "An app that answers one question",
    text: "A finder, a calculator, a checker or a planner. It opens in the browser, so nobody has to install anything.",
    proof: ["CabinVolt", "Shoe Finder", "SolarPayback"],
    ask: "I’d like an app that answers ",
  },
  {
    id: "ai",
    title: "AI where it helps, rules where it counts",
    text: "A model drafts, sorts or compares. Scores and limits stay in fixed rules you can read, and a person approves what goes out.",
    proof: ["Best at What", "PromptGrade", "QuizForge AI"],
    ask: "I’d like to use AI for ",
  },
  {
    id: "data",
    title: "Scattered facts, in one search",
    text: "Official sources gathered in one place. Every result keeps its date and a link to the original.",
    proof: ["TenderAtlas", "Signalroom", "Borderwise"],
    ask: "I’d like one place to search ",
  },
  {
    id: "three-d",
    title: "Rooms, roads and parts in 3D",
    text: "A 3D view that opens in the browser and settles something practical, before anyone moves, drives or prints.",
    proof: ["Roadmuse", "Pithami", "Plaka"],
    ask: "I’d like to show in 3D ",
  },
  {
    id: "upkeep",
    title: "Programs that keep a site healthy",
    text: "Regular checks on search engines, AI assistants and product links. Small repairs come with a backup. Bigger decisions wait for you.",
    proof: ["Index Engine", "AEO Engine", "Amazon Engine"],
    ask: "I’d like regular checks on ",
  },
];
