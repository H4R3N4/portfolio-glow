import type { Lang } from "@/lib/i18n";
import data from "./projet.json";

export type Project = {
  id: string;
  title: string;
  image: string;
  github: string | null;
  demo: string | null;
  technologies: string[];
  description: Record<Lang, string>;
};

// Resolve image file names from projet.json to bundled asset URLs.
const images = import.meta.glob<string>("./images/*", {
  eager: true,
  import: "default",
});

export const projects: Array<Project & { imageUrl: string }> = (data as Project[]).map((p) => ({
  ...p,
  imageUrl: images[`./images/${p.image}`] ?? "",
}));
