export const pageContent = {
  name: "pageContent",
  title: "Page Content",
  type: "document",
  fields: [
    { name: "page", title: "Page", type: "string", options: { list: ["home", "about", "services", "contact"] } },
    { name: "section", title: "Section Key", type: "string" },
    { name: "title", title: "Title", type: "string" },
    { name: "subtitle", title: "Subtitle", type: "string" },
    { name: "content", title: "Content", type: "blockContent" },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
  ],
};
