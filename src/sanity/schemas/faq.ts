export const faq = {
  name: "faq",
  title: "FAQs",
  type: "document",
  fields: [
    { name: "question", title: "Question", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "answer", title: "Answer", type: "text", rows: 4 },
    { name: "category", title: "Category", type: "string", options: { list: ["Shipping", "Services", "Tracking", "Documentation", "Policies", "Pricing"] } },
    { name: "order", title: "Display Order", type: "number" },
  ],
};
