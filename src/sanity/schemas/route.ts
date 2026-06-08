export const route = {
  name: "route",
  title: "Shipping Routes",
  type: "document",
  fields: [
    { name: "origin", title: "Origin", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "destination", title: "Destination", type: "string" },
    { name: "method", title: "Shipping Method", type: "string", options: { list: ["air", "sea"] } },
    { name: "duration", title: "Transit Duration", type: "string" },
    { name: "frequency", title: "Frequency", type: "string" },
    { name: "description", title: "Description", type: "text", rows: 2 },
    { name: "order", title: "Display Order", type: "number" },
  ],
};
