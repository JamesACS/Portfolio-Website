import { defineConfig, defineCollection, s } from "velite";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import remarkGfm from "remark-gfm";

const posts = defineCollection({
  name: "Post",
  pattern: "posts/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      description: s.string().optional(),
      date: s.isodate(),
      category: s.string(),
      image: s.string().optional(),
      featured: s.boolean().default(false),
      tags: s.array(s.string()).default([]),
      body: s.mdx(),
      raw: s.raw(),
      path: s.path(),
    })
    .transform((data) => {
      const slugAsParams = data.path.replace(/^posts\//, "");
      
      // Compute reading time from the raw markdown body (not compiled code)
      const wordsPerMinute = 200;
      const textContent = (data.raw || "")
        .replace(/```[\s\S]*?```/g, " ") // Remove code blocks
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // Strip links/images, keep text
        .replace(/[#>*_`~-]/g, " ") // Remove markdown syntax
        .replace(/\s+/g, " ")
        .trim();
      
      const wordCount = textContent.split(/\s+/).filter((w) => w.length > 0).length;
      const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));

      return {
        title: data.title,
        description: data.description,
        date: data.date,
        category: data.category,
        image: data.image,
        featured: data.featured,
        tags: data.tags,
        body: data.body,
        slug: `/blog/posts/${slugAsParams}`,
        slugAsParams,
        readingTime: {
          text: `${minutes} min read`,
          minutes,
          words: wordCount,
        },
      };
    }),
});

const pages = defineCollection({
  name: "Page",
  pattern: "pages/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      description: s.string().optional(),
      image: s.string().optional(),
      body: s.mdx(),
      path: s.path(),
    })
    .transform((data) => {
      const slugAsParams = data.path.replace(/^pages\//, "");

      return {
        title: data.title,
        description: data.description,
        image: data.image,
        body: data.body,
        slug: `/${slugAsParams}`,
        slugAsParams,
      };
    }),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { posts, pages },
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ["anchor"],
          },
        },
      ],
    ],
  },
});
