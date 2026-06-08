export const partner = {
  name: "partner",
  title: "Partners",
  type: "document",
  fields: [
    { name: "name", title: "Company Name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "logo", title: "Logo", type: "image", options: { hotspot: true } },
    { name: "url", title: "Website URL", type: "url" },
    { name: "order", title: "Display Order", type: "number" },
  ],
};
