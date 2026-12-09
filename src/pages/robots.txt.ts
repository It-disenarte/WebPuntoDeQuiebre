import type { APIRoute } from "astro";
import { site } from "../content/site";

export const prerender = true;

// /creadores se mantiene rastreable para que Google lea su "noindex"; no se lista en el sitemap.
export const GET: APIRoute = () =>
  new Response(
    [
      "User-agent: *",
      "Allow: /",
      "Disallow: /api/",
      "",
      `Sitemap: ${site.url}/sitemap-index.xml`,
      "",
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
