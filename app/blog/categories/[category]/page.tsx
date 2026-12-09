import type { Metadata } from "next";
import Link from "next/link";
import { TagIcon } from "lucide-react";
import { getPostsByCategory, getAllCategories } from "@/lib/content";
import { tagHref } from "@/lib/format";
import { PostCard } from "@/components/PostCard";
import { PageHeader } from "@/components/PageHeader";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map(({ category }) => ({
    category,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const postCount = getPostsByCategory(category).length;

  return {
    title: `${category.charAt(0).toUpperCase() + category.slice(1)}`,
    description: `${postCount} ${postCount === 1 ? "post" : "posts"} in the ${category} category`,
  };
}

export default async function CategoryPostsPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryPosts = getPostsByCategory(category);

  if (categoryPosts.length === 0) {
    return (
      <PageHeader
        title="No posts found"
        backHref="/blog"
        backLabel="Back to Blog"
      />
    );
  }

  // Get unique tags for this category
  const categoryTags = [...new Set(categoryPosts.flatMap((post) => post.tags))];

  // Determine bento grid spans based on index
  const getGridSpan = (index: number, total: number) => {
    if (total === 1) return "md:col-span-4 md:row-span-2";
    if (total === 2) return "md:col-span-2 md:row-span-2";
    if (index === 0) return "md:col-span-2 md:row-span-2";
    if (index === 1) return "md:col-span-2 md:row-span-1";
    if (index === 2) return "md:col-span-2 md:row-span-1";
    return "md:col-span-1 md:row-span-1";
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title={category}
        description={`${categoryPosts.length} ${categoryPosts.length === 1 ? "post" : "posts"} in this category`}
      />

      {/* Tags filter */}
      {categoryTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <TagIcon className="h-4 w-4 text-neutral-400" />
          {categoryTags.map((tag) => (
            <Link
              key={tag}
              href={tagHref(tag)}
              className="text-xs px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-colordanger hover:text-white transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>
      )}

      {/* Bento Grid */}
      <div className="bento-grid">
        {categoryPosts.map((post, index) => (
          <PostCard
            key={post.slugAsParams}
            post={post}
            variant="bento"
            showTags
            showFeatured
            className={getGridSpan(index, categoryPosts.length)}
          />
        ))}
      </div>
    </div>
  );
}