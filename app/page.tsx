import type { Metadata } from "next";
import { ProjectSlider } from "@/components/project-slider";
import { getProjects } from "@/lib/projects";
import { getLivePosts } from "@/lib/posts";
import PostRow from "@/components/post-row";
import { SectionTitle } from "@/components/section-title";
import { getExperiences } from "@/lib/experiences";
import { ExperienceList } from "@/components/experience-list";
import { HighlightList } from "@/components/highlight-list";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/cta-button";
import { siteConfig } from "@/lib/site";

// Headline numbers, each taken from a role in the experience list below.
const stats = [
  { value: "7+ yrs", label: "shipping web products" },
  { value: "~3M", label: "students reached at Prosple" },
  { value: "92%", label: "faster listings at Reelist8" },
];

// Rebuild at most hourly so scheduled posts go live without a deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Gubriyel | Software Engineer",
  description:
    "Gabriel Sufrir is a frontend engineer at Prosple who builds interfaces around how people actually think, drawing on psychology and a full-stack background.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: "Gabriel Sufrir | Frontend Engineer Portfolio",
    description:
      "Frontend engineer building interfaces around how people actually think.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Sufrir | Frontend Engineer Portfolio",
    description:
      "Frontend engineer building interfaces around how people actually think.",
  },
};

export default async function Home() {
  const sortedPosts = getLivePosts();
  const projects = await getProjects();
  const experiences = await getExperiences();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
    jobTitle: "Frontend Specialist Engineer",
    worksFor: { "@type": "Organization", name: "Prosple" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Pamantasan ng Lungsod ng Muntinlupa",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Node.js",
      "UX design",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <section className="mb-8 mt-10">
        <h1 className="sr-only">Gabriel Sufrir</h1>
        <div
          className="enter flex flex-col gap-4 leading-relaxed text-muted-foreground"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <p>
            Frontend engineer at{" "}
            <span className="text-foreground">Prosple</span> and Computer
            Science Instructor at{" "}
            <span className="text-foreground">
              Pamantasan ng Lungsod ng Muntinlupa
            </span>
            , building products end to end on the side. I care most about the
            small moments where people hesitate: a button that shifts right
            before you tap it, a form that scolds you before you&apos;ve
            finished typing, a screen that loads empty and leaves you wondering
            if it broke.
          </p>
        </div>

        <dl
          className="enter mt-8 grid grid-cols-3 gap-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="surface flex flex-col gap-1 p-4 sm:p-5"
            >
              <dt className="order-2 text-xs leading-snug text-muted-foreground sm:text-sm">
                {stat.label}
              </dt>
              <dd className="order-1 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Reveal as="section" className="mt-6">
        <SectionTitle title="Experience" />
        <ExperienceList experiences={experiences} />
      </Reveal>

      <Reveal as="section" className="mt-16">
        <SectionTitle
          title="Projects"
          action={
            projects.length > 1
              ? { href: "/projects", label: "See all" }
              : undefined
          }
        />
        <ProjectSlider projects={projects} />
      </Reveal>

      <Reveal as="section" className="mt-16">
        <SectionTitle
          title="Writing"
          action={{ href: "/blogs", label: "All posts" }}
        />
        <div className="-mx-4 flex flex-col sm:-mx-5">
          {sortedPosts.slice(0, 3).map((post) => (
            <PostRow key={post.slug} {...post} />
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="mt-16">
        <SectionTitle title="Background" />
        <HighlightList
          groups={[
            {
              label: "Education",
              entries: [
                {
                  title: "BS Information Technology, Cum Laude",
                  details: ["Pamantasan ng Lungsod ng Muntinlupa · July 2026"],
                },
              ],
            },
            {
              label: "Awards",
              entries: [
                {
                  title: "Mayor's Excellency Award",
                  details: ["Mayor Ruffy Biazon"],
                },
                {
                  title: "Congress Medal of Excellence",
                  details: ["Representative Jaime “Jimmy” Fresnedi"],
                },
                {
                  title: "Dean's Lister",
                  details: ["All eligible semesters, 2nd year onward"],
                },
              ],
            },
            {
              label: "Talk",
              entries: [
                {
                  title: "Career Development",
                  details: ["DSDB: Digital Skills & Design Bootcamp · PUP"],
                },
              ],
            },
            {
              label: "Certificate",
              entries: [
                {
                  title: "Foundations of User Experience (UX) Design",
                  details: ["Google · Coursera course · August 2022"],
                  href: "https://www.coursera.org/account/accomplishments/verify/38MNUK5STD2N",
                },
              ],
            },
            {
              label: "Community",
              entries: [
                {
                  title: "Google Developer Group Manila",
                  details: ["Member"],
                },
              ],
            },
          ]}
        />
      </Reveal>

      <Reveal>
        <CtaButton
          href="/contact"
          label="Get in touch"
          hint="open to work and projects"
          className="mt-16"
        />
      </Reveal>
    </main>
  );
}
