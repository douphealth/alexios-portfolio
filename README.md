# Alexios Papaioannou’s portfolio

The portfolio sorts every public project into five kinds: websites, apps and tools, Cloudflare systems, Pages builds and GitHub repositories. Each kind has one color, one icon and one count, used on every page. It also has five case studies and a working [PromptGrade lab](https://alexios-portfolio.pages.dev/#prompt-lab).

**[Open the portfolio](https://alexios-portfolio.pages.dev/) · [Browse all projects](https://alexios-portfolio.pages.dev/projects)**

## How the home page is built

| Section                       | What it shows                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| Map                           | Which app lives on which website, and which Cloudflare code runs behind it            |
| Case studies                  | Five projects explained                                                               |
| Websites                      | Ten sites on their own domains, with the apps each one hosts                          |
| Apps and tools                | Every live app, by topic                                                              |
| Cloudflare systems            | Which parts (Worker, Pages Functions, D1, KV, Durable Object, Cron) each project uses |
| Pages builds and repositories | One square per record, with later versions of a tool outlined                         |

A line on the map means one of two things: both projects share a domain, or both have the same live address. Nothing is drawn by hand.

## Explore the work

| Website                                                                      | Focus                                        |
| ---------------------------------------------------------------------------- | -------------------------------------------- |
| [GearUpToFit](https://gearuptofit.com/)                                      | Running gear, training tools and calculators |
| [Affiliate Marketing for Success](https://affiliatemarketingforsuccess.com/) | Affiliate publishing, SEO and monetization   |
| [FrenchyFab](https://frenchyfab.com/)                                        | French Bulldog care and training             |
| [Efficient GPT Prompts](https://efficientgptprompts.com/)                    | Prompt libraries and AI workflows            |
| [Plantastic Haven](https://plantastichaven.com/)                             | Indoor plants and care guides                |
| [Mystical Digits](https://mysticaldigits.com/)                               | Numerology and number calculators            |
| [Mice Gone Guide](https://micegoneguide.com/)                                | Home inspection and mouse prevention         |
| [GearUpToGrow](https://gearuptogrow.com/)                                    | Focus, habits and learning                   |
| [ImageAlchemy](https://imagealchemy.app/)                                    | Private image compression and conversion     |
| [OpenClaw Skills Hub](https://openclaw-skillshub.com/)                       | Agent skills and installation guides         |

## Apps by topic

The **Apps and tools** section shows the six newest apps with a picture of the live app. Visitors can pick a topic, or open the full list.

| Topic                | Apps                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AI & software        | [Best at What](https://pinpoint-ai-47c.pages.dev/), [Signalroom](https://signalroom.store/), [STOP THAT!](https://stopthat.shop/), [QuizForge AI](https://quiz-forge-ai-pro.pages.dev/), [PromptGrade](https://promptgrade.efficientgptprompts.com/)                                                                                                                                          |
| Health & running     | [Long Light](https://run.gearuptofit.com/), [FoodScan](https://food-scan.gearuptofit.com/), [The Daily Table](https://daily-table.gearuptofit.com/), [Fitness Plan](https://fitness-plan.gearuptofit.com/), [Shoe Finder](https://gearuptofit.com/shoe-finder/), [Watch Match](https://gearuptofit.com/watch-match/), [Supplement Match](https://gearuptofit.com/supplement-match/)           |
| Home, plants & pets  | [Topsoil](https://plants.plantastichaven.com/), [Pithami](https://pithami.pages.dev/), [Stain Solver](https://stainsolver.shop/), [Check The Tag](https://checkthetag.shop/), [ProCare](https://procare.plantastichaven.com/), [Frenchie Care Plan](https://care-plan.frenchyfab.com/), [Mouse Control Planner](https://elimination.micegoneguide.com/)                                       |
| Money, work & travel | [TenderAtlas](https://tenderatlas.shop/), [SolarPayback](https://solarpayback.shop/), [CabinVolt](https://cabinvolt.shop/), [BuyOnce](https://buyonce.site/), [Fix or Refund?](https://fixorrefund.shop/), [BorderCover Atlas](https://bordercover.shop/), [Offramp](https://offramp-xkm.pages.dev/), [Borderwise](https://borderwise.online/), [GrowOS](https://grow-plan.gearuptogrow.com/) |
| Making & fun         | [Your Year](https://year.mysticaldigits.com/), [Plaka](https://plaka-3d.pages.dev/), [Mystic Blueprint](https://blueprint.mysticaldigits.com/)                                                                                                                                                                                                                                                |

## Development

Use Bun with the committed lockfile. The application uses TanStack Start, React, TypeScript and Tailwind CSS.

```sh
bun install --frozen-lockfile
bun run dev
```

Before publishing, run the type check, interaction tests and production build.

```sh
bunx tsc --noEmit
bun run test
bun run build
```

## Portfolio data

The websites, apps, Cloudflare systems, contact links and case studies live in [portfolio.ts](src/data/portfolio.ts). Repository and Pages records live separately in [inventory.ts](src/data/inventory.ts). [kinds.ts](src/data/kinds.ts) names and counts the five kinds, and [map.ts](src/data/map.ts) works out the map from the same data. Optimized website artwork lives in [public/network](public/network).

Before adding a Cloudflare system, check in its public code that it really uses each part you list.

To add an app, put it first in `recentProjects` with a topic from `appTopics`, one plain sentence and a picture of the live app in [public/apps](public/apps) (800 × 450 WebP, under 45 KB). The map, counts, search and the page with all projects follow from that entry.

The homepage renders the main website links on the server. Visitors can filter the collection, preview a project, or open its website directly. Every project can be searched and filtered at **/projects**, and case studies have permanent **/work/** routes.

## Interactive prompt lab

The [local evaluator](src/lib/promptScore.ts) uses the scoring portion of [PromptGrade v2](https://github.com/douphealth/neural-prompt-coach/blob/1af14baff885dd8eb8fd8f0742a22c5276b4efb6/src/lib/promptAnalyzer.ts). It checks eight structural dimensions without storing or transmitting prompt text. A score describes prompt structure, not the truth of a model response. When updating the rubric, keep the linked [scoring report](https://github.com/douphealth/neural-prompt-coach/blob/1af14baff885dd8eb8fd8f0742a22c5276b4efb6/docs/scoring-consistency.md), examples and [regression tests](src/test/applied-ai.test.tsx) aligned.

## Appearance and website artwork

Day/night follows the device by default. The sun/moon control saves a visitor’s choice in their browser, and **Use device theme** in the footer restores the default. Site-wide color tokens adapt without a flash or a server request.

The website explorer’s original project illustrations are in [public/network/studio](public/network/studio). Keep thumbnail, medium and large images separate so the page only requests the size it needs. Illustrations are labelled and don't depict actual product interfaces.

## Deployment

The existing Cloudflare Pages project builds from GitHub. After pushing to **main**, check the Cloudflare Pages result on that commit and open the production URL above. To roll back a release, revert its commit and push the revert.
