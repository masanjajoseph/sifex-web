export const blogPost = {
  name: "blogPost",
  title: "Blog Posts",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 } },
    { name: "excerpt", title: "Excerpt", type: "text", rows: 2 },
    { name: "content", title: "Content", type: "blockContent" },
    { name: "image", title: "Featured Image", type: "image", options: { hotspot: true } },
    { name: "author", title: "Author", type: "string" },
    { name: "category", title: "Category", type: "string" },
    { name: "tags", title: "Tags", type: "array", of: [{ type: "string" }] },
    { name: "publishedAt", title: "Published At", type: "datetime" },
  ],
};
