import type { MetadataRoute } from "next";
import { services } from "@/data/services";
export default function sitemap():MetadataRoute.Sitemap{const base="https://ai.digitalmartinn.com";return ["","/about","/services","/blog","/contact",...services.map(s=>`/services/${s.slug}`)].map(url=>({url:base+url,lastModified:new Date(),changeFrequency:"monthly",priority:url===""?1:.7}))}
