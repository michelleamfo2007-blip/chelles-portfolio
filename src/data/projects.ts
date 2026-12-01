import data from "./projects.json";

export type ProjectMockup = "desktop" | "phone";

export type Project = {
  title: string;
  description: string;
  link: string;
  tags: string[];
  featured?: boolean;
  preview?: string;
  mockup?: ProjectMockup;
};

const normalizeLink = (link: string) =>
  link.trim().replace(/^https?:\/\//, "").replace(/\/$/, "");

export const projects: Project[] = (data.projects as Project[]).map((p) => ({
  ...p,
  link: normalizeLink(p.link),
  tags: p.tags ?? [],
  mockup: p.mockup === "phone" ? "phone" : p.preview ? "desktop" : undefined,
}));

export const featuredProjects = projects.filter((p) => p.featured);

export const allProjectTags = Array.from(
  new Set(projects.flatMap((p) => p.tags))
).sort((a, b) => a.localeCompare(b));
