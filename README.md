# Alexios Papaioannou’s portfolio

The portfolio opens with three applied AI case studies and a working [PromptGrade lab](https://alexios-portfolio.pages.dev/#prompt-lab). It also includes ten independent websites, a collection of apps by topic, Cloudflare deployments and two engineering case studies.

**[Open the portfolio](https://alexios-portfolio.pages.dev/) · [Browse the project atlas](https://alexios-portfolio.pages.dev/projects)**

## Explore the work

| Website | Focus |
| --- | --- |
| [GearUpToFit](https://gearuptofit.com/) | Running gear, training tools and calculators |
| [Affiliate Marketing for Success](https://affiliatemarketingforsuccess.com/) | Affiliate publishing, SEO and monetization |
| [FrenchyFab](https://frenchyfab.com/) | French Bulldog care and training |
| [Efficient GPT Prompts](https://efficientgptprompts.com/) | Prompt libraries and AI workflows |
| [Plantastic Haven](https://plantastichaven.com/) | Indoor plants and care guides |
| [Mystical Digits](https://mysticaldigits.com/) | Numerology and number calculators |
| [Mice Gone Guide](https://micegoneguide.com/) | Home inspection and mouse prevention |
| [GearUpToGrow](https://gearuptogrow.com/) | Focus, habits and learning |
| [ImageAlchemy](https://imagealchemy.app/) | Private image compression and conversion |
| [OpenClaw Skills Hub](https://openclaw-skillshub.com/) | Agent skills and installation guides |

## Apps by topic

The **More from the studio** section shows the six newest apps with a picture of the live app. Visitors can pick a topic, or open the full list.

| Topic | Apps |
| --- | --- |
| AI & software | [Best at What](https://pinpoint-ai-47c.pages.dev/), [Signalroom](https://signalroom.store/), [STOP THAT!](https://stopthat.shop/) |
| Health & running | [Long Light](https://run.gearuptofit.com/), [FoodScan](https://food-scan.gearuptofit.com/), [The Daily Table](https://daily-table.gearuptofit.com/), [Fitness Plan](https://fitness-plan.gearuptofit.com/), [Shoe Finder](https://gearuptofit.com/shoe-finder/), [Watch Match](https://gearuptofit.com/watch-match/), [Supplement Match](https://gearuptofit.com/supplement-match/) |
| Home, plants & pets | [Topsoil](https://plants.plantastichaven.com/), [Pithami](https://pithami.pages.dev/), [Stain Solver](https://stainsolver.shop/), [Check The Tag](https://checkthetag.shop/), [ProCare](https://procare.plantastichaven.com/), [Frenchie Care Plan](https://care-plan.frenchyfab.com/), [Mouse Control Planner](https://elimination.micegoneguide.com/) |
| Money, work & travel | [TenderAtlas](https://tenderatlas.shop/), [SolarPayback](https://solarpayback.shop/), [CabinVolt](https://cabinvolt.shop/), [BuyOnce](https://buyonce.site/), [Fix or Refund?](https://fixorrefund.shop/), [BorderCover Atlas](https://bordercover.shop/), [Offramp](https://offramp-xkm.pages.dev/) |
| Making & fun | [Your Year](https://year.mysticaldigits.com/), [Plaka](https://plaka-3d.pages.dev/), [Mystic Blueprint](https://blueprint.mysticaldigits.com/) |

## Development

Use Bun with the committed lockfile. The application uses TanStack Start, React, TypeScript and Tailwind CSS.

~~~sh
bun install --frozen-lockfile
bun run dev
~~~

Before publishing, run the type check, interaction tests and production build.

~~~sh
bunx tsc --noEmit
bun run test
bun run build
~~~

## Portfolio data

The featured work, main websites, project descriptions, contact links and case studies live in [portfolio.ts](src/data/portfolio.ts). Each main website has a destination, a reader task and a matching image. Optimized website artwork lives in [public/network](public/network). Historical repository and Pages records live separately in [inventory.ts](src/data/inventory.ts).

To add an app, put it first in `recentProjects` with a topic from `appTopics`, one plain sentence and a picture of the live app in [public/apps](public/apps) (800 × 450 WebP, under 45 KB). The section order, topic counts, search, atlas and structured data follow from that entry. A prepared entry can wait behind a flag such as `SHOW_PITHAMI`.

The homepage renders the main website links on the server. Visitors can filter the collection, preview a project, or open its website directly. The searchable atlas is available at **/projects**, and case studies have permanent **/work/** routes.

## Interactive prompt lab

The [local evaluator](src/lib/promptScore.ts) uses the scoring portion of [PromptGrade v2](https://github.com/douphealth/neural-prompt-coach/blob/1af14baff885dd8eb8fd8f0742a22c5276b4efb6/src/lib/promptAnalyzer.ts). It checks eight structural dimensions without storing or transmitting prompt text. A score describes prompt structure, not the truth of a model response. When updating the rubric, keep the linked [scoring report](https://github.com/douphealth/neural-prompt-coach/blob/1af14baff885dd8eb8fd8f0742a22c5276b4efb6/docs/scoring-consistency.md), examples and [regression tests](src/test/applied-ai.test.tsx) aligned.

## Appearance and website artwork

Day/night follows the device by default. The sun/moon control saves a visitor’s choice in their browser, and **Use device theme** in the footer restores the default. Site-wide color tokens adapt without a flash or a server request.

The website explorer’s original project illustrations are in [public/network/studio](public/network/studio). Keep thumbnail, medium and large images separate so the page only requests the size it needs. Illustrations are labelled and don't depict actual product interfaces.

## Deployment

The existing Cloudflare Pages project builds from GitHub. After pushing to **main**, check the Cloudflare Pages result on that commit and open the production URL above. To roll back a release, revert its commit and push the revert. The [Lovable project](https://lovable.dev/projects/e7da7d2b-43a7-4547-bf6c-a4ae6d407d4e) remains connected to this repository.
