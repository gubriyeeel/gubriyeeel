import { posts, type Post } from "#site/content";
import { sortPosts } from "@/lib/utils";

/**
 * A post is live once it's marked published and its date has arrived.
 * A date like 2026-12-08 means midnight UTC (8:00 AM in the Philippines).
 * Pages that use this must set `revalidate`, or they stay frozen at build time.
 */
export function isLive(post: Post) {
  return post.published && new Date(post.date).getTime() <= Date.now();
}

export function getLivePosts() {
  return sortPosts(posts.filter(isLive));
}
