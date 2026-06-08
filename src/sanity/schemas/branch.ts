export const branch = {
  name: "branch",
  title: "Branches",
  type: "document",
  fields: [
    { name: "city", title: "City", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "country", title: "Country", type: "string" },
    { name: "address", title: "Address", type: "text", rows: 2 },
    { name: "phone", title: "Phone", type: "string" },
    { name: "email", title: "Email", type: "string" },
    { name: "hours", title: "Business Hours", type: "string" },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "order", title: "Display Order", type: "number" },
  ],
};
