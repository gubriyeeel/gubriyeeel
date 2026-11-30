export type ProjectStatus = "Live" | "Prototype" | "In development" | "Completed";

export type Project = {
  slug: string;
  name: string;
  /** One line: what it does, for whom. */
  tagline: string;
  kind: string;
  year: string;
  status: ProjectStatus;
  role: string;
  url?: string;
  /** Cover tint for the card and case study header. */
  accent: string;
  /** Screenshot under /public, shown in the cover when present. */
  image?: string;
  stack: string[];
  problem: string;
  built: string[];
  decisions: { title: string; body: string }[];
  business: string[];
  next?: string;
};

const projects: Project[] = [
  {
    slug: "kainly",
    accent: "#34d399",
    name: "Kainly",
    tagline:
      "A calorie tracker for every Juan that installs from the browser and reminds you to log.",
    kind: "Consumer product",
    year: "2026",
    status: "Live",
    role: "Product, design and engineering",
    url: "https://www.kainly.com",
    image: "/projects/kainly.png",
    stack: ["Next.js 16", "React 19", "Better Auth", "Drizzle", "Neon Postgres", "Serwist", "Web Push"],
    problem:
      "Calorie tracking only works if people keep logging, and most people stop within days, usually because they forget. A native app adds another hurdle before day one: an app store listing, a download and an account, all before the first meal is logged.",
    built: [
      "An installable progressive web app, so it lives on the home screen without an app store.",
      "Web push reminders through the service worker, with a built-in notification tester for checking delivery.",
      "An offline fallback screen, so the app still opens without signal.",
      "Full account flow: sign-up, email verification, password reset and onboarding.",
      "Unit tests with Vitest and end-to-end tests with Playwright, plus a single verify script that runs lint, types, tests and build.",
    ],
    decisions: [
      {
        title: "Web app over native",
        body: "One codebase reaches Android and iOS (home-screen web apps support push since iOS 16.4), and releases ship instantly instead of waiting on store review.",
      },
      {
        title: "Reminders are the core feature",
        body: "Logging is a habit problem, not a database problem. Push reminders were built in from the first version, not added later.",
      },
    ],
    business: [
      "Retention is what makes a habit app work. Reminders target the exact moment people drop off.",
      "No app store fees or review queues, so experiments ship the same day.",
      "Installing from a link lowers the cost of every new user, from an ad or a shared post straight into the product.",
    ],
  },
];

export async function getProjects() {
  return projects;
}

export async function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
