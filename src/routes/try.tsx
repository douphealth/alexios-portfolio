import { createFileRoute } from "@tanstack/react-router";
import { PromptLab } from "@/components/site/PromptLab";
import { UrlCheck } from "@/components/site/UrlCheck";

const page = "https://alexios-portfolio.pages.dev/try";
const title = "Try It: a Prompt Score and a URL Check | Alexios Papaioannou";
const description =
  "Two small tools that run in your browser: score a prompt on eight fixed rules, or check the structure of a web address. Nothing you type is sent anywhere.";

export const Route = createFileRoute("/try")({
  head: () => ({
    links: [{ rel: "canonical", href: page }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: page },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://alexios-portfolio.pages.dev/share.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TryPage,
});

function TryPage() {
  return (
    <div className="try-page">
      <h1 className="wrap">Two tools to try here</h1>
      <PromptLab />
      <UrlCheck />
    </div>
  );
}
