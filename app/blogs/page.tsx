import type { Metadata } from "next";
import PostRow from "@/components/post-row";
import { getLivePosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

// Rebuild at most hourly so scheduled posts go live without a deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Frontend engineering notes on Next.js, TypeScript, content systems, and practical product development.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/blogs`,
    title: "Blog",
    description:
      "Frontend engineering notes on Next.js, TypeScript, content systems, and practical product development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description:
      "Frontend engineering notes on Next.js, TypeScript, content systems, and practical product development.",
  },
};

export default function BlogPage() {
  const sortedPosts = getLivePosts();

  return (
    <main>
      <section className="mb-6 mt-12">
        <h1 className="enter" style={{ "--i": 1 } as React.CSSProperties}>
          Notes on building for people.
        </h1>
      </section>

      <div className="-mx-4 flex flex-col gap-1 sm:-mx-5">
        {sortedPosts.map((post, i) => (
          <PostRow key={post.slug} {...post} index={i + 2} showDescription />
        ))}
      </div>
    </main>
  );
}
