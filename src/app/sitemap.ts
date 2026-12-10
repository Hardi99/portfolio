import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { site } from "@/lib/site";

// Pages fixes puis une entrée par projet. Pas de lastModified : sans date fiable,
// mieux vaut ne rien annoncer aux moteurs que de leur donner une date fausse.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projets", "/evenements"].map((path) => ({ url: `${site.url}${path}` }));
  const projectPages = projects.map((project) => ({ url: `${site.url}/projets/${project.slug}` }));
  return [...pages, ...projectPages];
}
