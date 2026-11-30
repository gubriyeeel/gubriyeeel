import { z } from "zod";

const experienceSchema = z.object({
  companyName: z.string(),
  position: z.string(),
  start: z.string().optional(),
  /** Leave out for a current role. */
  end: z.string().optional(),
  tech: z.array(z.string()),
});

export type Experience = z.infer<typeof experienceSchema>;

export async function getExperiences(): Promise<Experience[]> {
  return [
    {
      companyName: "Prosple",
      position: "Frontend Specialist Engineer",
      start: "2025-03-30",
      tech: ["React", "Next.js", "GraphQL", "TypeScript", "AWS", "Docker"],
    },
    {
      companyName: "Pamantasan ng Lungsod ng Muntinlupa",
      position: "Computer Science Instructor",
      start: "2026-09-01",
      tech: ["Programming", "Computing"],
    },
    {
      companyName: "Reelist8",
      position: "Software Engineer",
      start: "2024-06-01",
      end: "2025-03-30",
      tech: ["Next.js", "Django"],
    },
    {
      companyName: "creatix7",
      position: "Lead Software Engineer",
      start: "2023-05-01",
      end: "2024-06-01",
      tech: ["Next.js", "Bun", "Express", "Drizzle"],
    },
    {
      companyName: "Level 9 Virtual",
      position: "Web Application Developer",
      start: "2023-02-01",
      end: "2023-05-01",
      tech: ["React", "Wordpress", "Elementor"],
    },
  ];
}
