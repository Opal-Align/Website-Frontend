import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import heroPoster from "./assets/hero-assets/opal-vignette-poster.jpg";
import navLogo from "./assets/opal-gos-mark.webp";

/** Preload LCP / first-paint images before React mounts (Vite-resolved URLs). */
function preloadImage(href, { fetchPriority = "high" } = {}) {
  if (typeof document === "undefined" || !href) return;
  if (document.querySelector(`link[rel="preload"][as="image"][href="${href}"]`)) {
    return;
  }
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = href;
  if (fetchPriority) link.fetchPriority = fetchPriority;
  document.head.appendChild(link);
}

preloadImage(heroPoster, { fetchPriority: "high" });
preloadImage(navLogo, { fetchPriority: "high" });

const rootElement = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

/* Pages listed under `prerender` in seo/routes.js ship with server-rendered markup. */
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
