import { z } from "zod";

const experienceSchema = z.object({
  companyName: z.string(),
  position: z.string(),
  start: z.string().optional(),
  /** Leave out for a current role. */
  end: z.string().optional(),
  /** What changed because of the work, in one line each. */
  highlights: z.array(z.string()).default([]),
  tech: z.array(z.string()),
});

export type Experience = z.input<typeof experienceSchema>;

export async function getExperiences(): Promise<Experience[]> {
  return [
    {
      companyName: "Prosple",
      position: "Frontend Specialist Engineer",
      start: "2025-03-30",
      highlights: [
        "Led core search features that raised retention by about 32% and study-field searches by about 67%.",
        "Architected the company's first public package, removing Apollo from the codebase and improving caching and performance by 12%.",
        "Led location features used by about 3 million students, guiding the engineers who built them.",
      ],
      tech: ["React", "Next.js", "GraphQL", "TypeScript", "AWS", "Docker"],
    },
    {
      companyName: "Pamantasan ng Lungsod ng Muntinlupa",
      position: "Computer Science Instructor",
      start: "2026-09-01",
      highlights: [
        "Teaches programming and computing courses part-time.",
      ],
      tech: ["Programming", "Computing"],
    },
    {
      companyName: "Reelist8",
      position: "Technical Lead Engineer",
      start: "2024-09-01",
      end: "2025-03-30",
      highlights: [
        "Cut listing load times by 92%, from 6 s to 0.5 s, with caching, code splitting and server-side rendering in Next.js.",
        "Architected a real-time messaging system with Socket.io, Bun and Express that doubled the speed of lead handling.",
        "Cut new-engineer onboarding from weeks to one day through documentation and a streamlined setup.",
      ],
      tech: ["Next.js", "Django", "Socket.io", "Bun", "Express"],
    },
    {
      companyName: "creatix7",
      position: "Software Engineer",
      start: "2019-05-01",
      end: "2024-09-01",
      highlights: [
        "Built and shipped React, Node.js and Laravel software that modernised services for local government offices.",
        "Led feature work across projects and set code standards and a clean-code architecture.",
        "Mentored trainees and interns through code reviews.",
      ],
      tech: ["React", "Node.js", "Laravel", "Tailwind CSS"],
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
