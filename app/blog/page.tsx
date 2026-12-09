import type { Metadata } from "next";
import Link from "next/link";
import { TagIcon } from "lucide-react";
import { allPosts, getAllTags } from "@/lib/content";
import { sortByDateDesc, tagHref } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { ScrollAnimation, StaggerContainer } from "@/components/scrollAnimation";
import { PostCard } from "@/components/PostCard";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Blog",
  description: `${allPosts.length} articles across coding, building, writing, and general topics.`,
  openGraph: {
    title: `Blog | ${siteConfig.name}`,
    description: `${allPosts.length} articles across coding, building, writing, and general topics.`,
    url: `${siteConfig.url}/blog`,
  },
};

export default function Blog() {
  const sortedPosts = sortByDateDesc(allPosts);
  const tags = getAllTags().slice(0, 12); // Top 12 tags

  return (
    <div className="space-y-8">
      <PageHeader
        title="All Posts"
        description={`${sortedPosts.length} articles across all categories`}
      />

      {/* Tags */}
      {tags.length > 0 && (
        <ScrollAnimation animation="fade-up">
          <div className="p-4 rounded-xl glass-card">
            <div className="flex items-center gap-2 mb-3">
              <TagIcon className="h-4 w-4 text-neutral-400" />
              <span className="text-sm font-medium text-neutral-500">Popular Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map(({ tag, count }) => (
                <Link
                  key={tag}
                  href={tagHref(tag)}
                  className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-colordanger hover:text-white transition-colors"
                >
                  {tag} <span className="opacity-60">({count})</span>
                </Link>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      )}

      {/* Posts Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPosts.map((post) => (
          <PostCard key={post.slugAsParams} post={post} showTags showFeatured />
        ))}
      </StaggerContainer>
    </div>
  );
}