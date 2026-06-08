export const statistic = {
  name: "statistic",
  title: "Statistics",
  type: "document",
  fields: [
    { name: "value", title: "Value", type: "number", validation: (Rule: any) => Rule.required() },
    { name: "suffix", title: "Suffix (%, +, etc.)", type: "string" },
    { name: "label", title: "Label", type: "string" },
    { name: "icon", title: "Icon Name", type: "string", description: "Lucide icon name" },
    { name: "order", title: "Display Order", type: "number" },
  ],
};
