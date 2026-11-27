import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const SITE = "https://www.emirone.com";
const HOME_TITLE = "Emir One | Off-market add-ons for IT MSP platforms";

// Each route gets its own HTML file so crawlers see the right title,
// description and canonical URL without running JavaScript.
// Keep titles in step with usePageTitle() in each page.
const PAGES = [
  {
    path: "/about",
    title: "About | Emir One",
    description: "A note from the founder of Emir One on what we do for buyers of IT MSPs: research and owner introductions for a flat monthly fee.",
  },
  {
    path: "/deal-drop",
    title: "Get a free deal drop | Emir One",
    description: "Book a 30-minute call and share your buy box. You get three off-market IT MSPs that fit it before we speak, free.",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Emir One",
    description: "What emirone.com collects, why, and what you can do about it.",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Use | Emir One",
    description: "The terms for using emirone.com.",
  },
];

const DESCRIPTION_TAGS = /(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g;

function routeHtml(): Plugin {
  return {
    name: "route-html",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset") throw new Error("route-html: index.html not found in bundle");
      const html = String(index.source);
      for (const page of PAGES) {
        const out = html
          .replaceAll(HOME_TITLE, page.title)
          .replaceAll(`"${SITE}/"`, `"${SITE}${page.path}"`)
          .replace(DESCRIPTION_TAGS, `$1${page.description}"`);
        // Fail the build if index.html drifts and a replacement silently misses.
        if (out.includes(HOME_TITLE) || !out.includes(`href="${SITE}${page.path}"`) || (out.match(DESCRIPTION_TAGS) ?? []).length !== 3) {
          throw new Error(`route-html: head replacement failed for ${page.path}`);
        }
        this.emitFile({ type: "asset", fileName: `${page.path.slice(1)}/index.html`, source: out });
      }
    },
  };
}

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), routeHtml()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
