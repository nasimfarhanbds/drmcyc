import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Built as static files. GitHub Pages serves the site from /drmcyc/, Netlify from the root.
const netlify = process.env["NETLIFY"] === "true";
const base = netlify ? "/" : "/drmcyc/";
// Netlify provides the site's address in URL; link previews need it in full.
const siteUrl = netlify
  ? `${process.env["URL"] ?? ""}/`
  : "https://nasimfarhanbds.github.io/drmcyc/";

// robots.txt and sitemap.xml need the full address, which differs between the two hosts.
function searchFiles(): Plugin {
  const pages = ["", "about", "activities", "events", "committee", "gallery", "contact"];
  const urls = pages.map((page) => `  <url><loc>${siteUrl}${page}</loc></url>`).join("\n");
  return {
    name: "search-files",
    applyToEnvironment: (environment) => environment.name === "client",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({
  base,
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
    __BUILD_YEAR__: String(new Date().getFullYear()),
  },
  resolve: { dedupe: ["react", "react-dom"] },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // about.html instead of about/index.html, so "/about" opens without a trailing slash
        autoSubfolderIndex: false,
        filter: ({ path }: { path: string }) => !path.includes("#"),
      },
      pages: [
        { path: "/" },
        { path: "/404", prerender: { enabled: true, outputPath: "/404.html" } },
      ],
    }),
    viteReact(),
    searchFiles(),
  ],
});
