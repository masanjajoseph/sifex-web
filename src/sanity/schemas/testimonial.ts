export const testimonial = {
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    { name: "name", title: "Client Name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "role", title: "Role", type: "string" },
    { name: "company", title: "Company", type: "string" },
    { name: "content", title: "Testimonial Content", type: "text", rows: 4 },
    { name: "rating", title: "Rating", type: "number", options: { list: [1, 2, 3, 4, 5] } },
    { name: "avatar", title: "Avatar", type: "image", options: { hotspot: true } },
    { name: "order", title: "Display Order", type: "number" },
  ],
};
