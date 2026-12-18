import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { services } from "@/data/services";

const origin = "https://ai.digitalmartinn.com";

// Discover literal article routes when the site is built.
function blogArticlePaths(): string[] {
  const blogDirectory = path.join(process.cwd(), "app", "blog");
  if (!existsSync(blogDirectory)) return [];

  function visit(directory: string, segments: string[]): string[] {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
      if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith("(") || entry.name.includes("[")) return [];
      const articleDirectory = path.join(directory, entry.name);
      const articleSegments = [...segments, entry.name];
      const page = ["page.tsx", "page.ts", "page.jsx", "page.js"]
        .map((name) => path.join(articleDirectory, name))
        .find(existsSync);
      const source = page ? readFileSync(page, "utf8") : "";
      const excluded = /\bnoindex\b|\bindex\s*:\s*false\b|\bredirect\s*\(/.test(source);
      return [
        ...(page && !excluded ? [`/blog/${articleSegments.join("/")}`] : []),
        ...visit(articleDirectory, articleSegments),
      ];
    });
  }

  return visit(blogDirectory, []);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    "/blog",
    "/contact",
    ...services.map((service) => `/services/${service.slug}`),
    ...blogArticlePaths(),
  ];

  return [...new Set(paths)].map((pathname) => ({ url: `${origin}${pathname}` }));
}
