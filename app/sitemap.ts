import type { MetadataRoute } from "next";
import { getLivePosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { getProjects } from "@/lib/projects";

// Rebuild at most hourly so scheduled posts go live without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", "/blogs", "/projects", "/contact"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const blogRoutes = getLivePosts().map((post) => ({
      url: `${siteConfig.url}/blogs/${post.slugAsParams}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const projectRoutes = (await getProjects()).map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...routes, ...blogRoutes, ...projectRoutes];
}
