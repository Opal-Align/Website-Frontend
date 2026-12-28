import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";
import { HEAD_END, HEAD_START, ROUTES, renderHead, urlFor } from "./routes.js";

const PLACEHOLDER = "<!-- seo:head -->";
const EMPTY_ROOT = '<div id="root"></div>';
const SSR_ENTRY = "src/entry-server.jsx";
const HOME = ROUTES.find((route) => route.path === "/");

const routeForUrl = (url = "/") => {
  const pathname = url.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return ROUTES.find((route) => route.path === pathname) ?? HOME;
};

/* Sitemap and llms.txt are hand-edited; fail the build if they drift from ROUTES. */
function assertPublicFilesMatchRoutes(root) {
  const expected = ROUTES.map((route) => urlFor(route.path)).sort();
  const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  const llms = fs.readFileSync(path.join(root, "public/llms.txt"), "utf8");

  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  const llmsUrls = [...new Set(
    [...llms.matchAll(/\((https:\/\/www\.opalalign\.com[^)]*)\)/g)].map((m) => m[1]),
  )].sort();

  const problems = [];
  if (JSON.stringify(sitemapUrls) !== JSON.stringify(expected)) {
    problems.push(`sitemap.xml <loc> entries ${JSON.stringify(sitemapUrls)}`);
  }
  if (JSON.stringify(llmsUrls) !== JSON.stringify(expected)) {
    problems.push(`llms.txt site links ${JSON.stringify(llmsUrls)}`);
  }
  if (sitemap.match(/<url>/g)?.length !== sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)?.length) {
    problems.push("sitemap.xml: every <url> needs an ISO <lastmod>");
  }
  if (problems.length) {
    throw new Error(`[seo] expected ${JSON.stringify(expected)} but found:\n  ${problems.join("\n  ")}`);
  }
}

/* Builds src/entry-server.jsx for Node and renders every `prerender` route to HTML. */
async function prerenderBodies(root) {
  const routes = ROUTES.filter((route) => route.prerender);
  const bodies = new Map();
  if (!routes.length) return bodies;

  const ssrOutDir = path.join(root, "node_modules/.cache/opal-ssr");
  await build({
    configFile: false,
    root,
    logLevel: "warn",
    plugins: [react()],
    build: { ssr: SSR_ENTRY, outDir: ssrOutDir, emptyOutDir: true, copyPublicDir: false },
  });

  try {
    const entry = path.join(ssrOutDir, `${path.basename(SSR_ENTRY, ".jsx")}.js`);
    const { render } = await import(`${pathToFileURL(entry).href}?t=${Date.now()}`);
    for (const route of routes) {
      const html = await render(route.path);
      if (!html.includes("<h1")) throw new Error(`[seo] prerendered ${route.path} has no <h1>`);
      bodies.set(route.path, html);
    }
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
  return bodies;
}

export default function seoRoutes() {
  let config;

  return {
    name: "opal-seo-routes",
    configResolved(resolved) {
      config = resolved;
    },
    buildStart() {
      if (config.command === "build") assertPublicFilesMatchRoutes(config.root);
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        if (!html.includes(PLACEHOLDER)) {
          throw new Error(`[seo] index.html is missing ${PLACEHOLDER}`);
        }
        const route = ctx.server ? routeForUrl(ctx.originalUrl) : HOME;
        return html.replace(PLACEHOLDER, renderHead(route));
      },
    },
    async closeBundle() {
      if (config.command !== "build" || config.build.ssr) return;
      const outDir = path.resolve(config.root, config.build.outDir);
      const bodies = await prerenderBodies(config.root);
      const indexHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const start = indexHtml.indexOf(HEAD_START);
      const end = indexHtml.indexOf(HEAD_END) + HEAD_END.length;
      if (start < 0 || end < HEAD_END.length) {
        throw new Error("[seo] built index.html is missing the seo head markers");
      }

      for (const route of ROUTES) {
        if (route.path === "/") continue;
        let html = indexHtml.slice(0, start) + renderHead(route) + indexHtml.slice(end);
        if (bodies.has(route.path)) {
          if (!html.includes(EMPTY_ROOT)) throw new Error(`[seo] index.html is missing ${EMPTY_ROOT}`);
          html = html.replace(EMPTY_ROOT, `<div id="root">${bodies.get(route.path)}</div>`);
        }
        const dir = path.join(outDir, route.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
    },
  };
}
