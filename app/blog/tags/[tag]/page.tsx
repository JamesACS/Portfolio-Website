import type { Metadata } from "next";
import { getPostsByTag, getAllTags } from "@/lib/content";
import { StaggerContainer } from "@/components/scrollAnimation";
import { PostCard } from "@/components/PostCard";
import { PageHeader } from "@/components/PageHeader";

interface TagPageProps {
  params: Promise<{
    tag: string;
  }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map(({ tag }) => ({
    tag: encodeURIComponent(tag),
  }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const postCount = getPostsByTag(decodedTag).length;

  return {
    title: `#${decodedTag}`,
    description: `${postCount} ${postCount === 1 ? "post" : "posts"} tagged with ${decodedTag}`,
  };
}

export default async function TagPostsPage({ params }: TagPageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const tagPosts = getPostsByTag(decodedTag);

  if (tagPosts.length === 0) {
    return (
      <PageHeader
        title={`No posts found for tag: ${decodedTag}`}
        backHref="/blog"
        backLabel="Back to Blog"
      />
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={decodedTag}
        description={`${tagPosts.length} ${tagPosts.length === 1 ? "post" : "posts"} tagged with “${decodedTag}”`}
        backHref="/blog"
        backLabel="Back to Blog"
        showAccent={false}
      />

      {/* Posts Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tagPosts.map((post) => (
          <PostCard key={post.slugAsParams} post={post} showFeatured />
        ))}
      </StaggerContainer>
    </div>
  );
}