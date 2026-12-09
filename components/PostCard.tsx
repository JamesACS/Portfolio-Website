import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/content";

interface PostCardProps {
  post: Post;
  variant?: "full" | "compact" | "bento";
  showTags?: boolean;
  showFeatured?: boolean;
  className?: string;
}

export function PostCard({
  post,
  variant = "full",
  showTags = false,
  showFeatured = false,
  className = "",
}: PostCardProps) {
  const isBento = variant === "bento";
  const isCompact = variant === "compact";

  return (
    <Link
      href={post.slug}
      className={`group relative rounded-xl overflow-hidden glass-card card-hover ${className}`}
    >
      {/* Background Image */}
      {post.image && (
        <div className={`relative ${isBento ? "absolute inset-0" : "h-40 overflow-hidden"}`}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {!isBento && <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />}
          {isBento && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />}

          {/* Category Badge */}
          {!isCompact && (
            <span className="absolute bottom-2 left-2 text-xs text-white/90 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm capitalize">
              {post.category}
            </span>
          )}

          {/* Featured Badge */}
          {showFeatured && post.featured && (
            <span className="absolute top-2 right-2 text-xs bg-colordanger text-white px-2 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className={isBento ? "relative z-10 p-5 h-full flex flex-col justify-end" : "p-4"}>
        {/* Tags */}
        {showTags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {post.tags.slice(0, isBento ? 3 : 2).map((tag) => (
              <span
                key={tag}
                className={`text-xs px-2 py-0.5 rounded-full ${
                  isBento && post.image
                    ? "bg-white/20 text-white/90"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h2
          className={`font-semibold mb-2 group-hover:text-colordanger transition-colors line-clamp-2 ${
            isBento ? "text-xl" : ""
          }`}
        >
          {post.title}
        </h2>

        {/* Description */}
        {post.description && !isCompact && (
          <p
            className={`text-sm mb-3 line-clamp-2 ${
              isBento && post.image
                ? "text-white/80"
                : "text-neutral-500 dark:text-neutral-400"
            }`}
          >
            {post.description}
          </p>
        )}

        {/* Meta */}
        <div
          className={`flex items-center gap-2 text-xs ${
            isBento && post.image ? "text-white/60" : "text-neutral-400"
          }`}
        >
          <span>{formatDate(post.date)}</span>
          <span>•</span>
          <span>{post.readingTime.text}</span>
        </div>
      </div>

      {/* Hover Arrow (bento only) */}
      {isBento && (
        <ArrowRightIcon
          className={`absolute bottom-4 right-4 h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 ${
            post.image ? "text-white" : "text-colordanger"
          }`}
        />
      )}
    </Link>
  );
}