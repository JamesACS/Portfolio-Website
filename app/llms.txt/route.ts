import { allPosts, allPages, getAllCategories, getAllTags } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";

// Generate /llms.txt following the llmstxt.org convention (https://llmstxt.org)
// so AI agents can discover and cite the site's content.
export const dynamic = "force-static";

export async function GET() {
  const posts = [...allPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const categories = getAllCategories();
  const tags = getAllTags();

  const lines: string[] = [];

  // Header
  lines.push(`# ${siteConfig.name}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");
  lines.push(
    `${siteConfig.name} is a Solutions Engineer, Support Expert, and Developer. This site contains ${posts.length} articles spanning support engineering, software development, Star Trek reviews, interviews, and personal projects.`
  );
  lines.push("");

  // Key pages
  lines.push("## Key Pages");
  lines.push("");
  for (const page of allPages) {
    const desc = page.description ? `: ${page.description}` : "";
    lines.push(`- [${page.title}](${siteConfig.url}${page.slug})${desc}`);
  }
  lines.push("");

  // Articles by category
  lines.push("## Articles by Category");
  lines.push("");
  for (const { category, count } of categories) {
    lines.push(`### ${category.charAt(0).toUpperCase() + category.slice(1)} (${count})`);
    lines.push("");
    const categoryPosts = posts.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    for (const post of categoryPosts) {
      const desc = post.description ? ` — ${post.description}` : "";
      lines.push(
        `- [${post.title}](${siteConfig.url}${post.slug}) (${formatDate(post.date, "MMMM d, yyyy")})${desc}`
      );
    }
    lines.push("");
  }

  // All articles chronologically
  lines.push("## All Articles (newest first)");
  lines.push("");
  for (const post of posts) {
    lines.push(
      `- [${post.title}](${siteConfig.url}${post.slug}) — ${formatDate(post.date, "yyyy-MM-dd")} — ${post.readingTime.text}`
    );
  }
  lines.push("");

  // Topics
  lines.push("## Topics");
  lines.push("");
  lines.push(
    tags
      .slice(0, 20)
      .map(({ tag, count }) => `${tag} (${count})`)
      .join(", ")
  );
  lines.push("");

  // Contact
  lines.push("## Contact");
  lines.push("");
  lines.push(`- Email: ${siteConfig.email}`);
  lines.push(`- LinkedIn: ${siteConfig.linkedin}`);
  lines.push(`- Bluesky: ${siteConfig.bluesky}`);
  lines.push(`- Booking: ${siteConfig.calendly}`);
  lines.push("");

  const body = lines.join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate",
    },
  });
}