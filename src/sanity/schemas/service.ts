const benefitField = {
  name: "benefits",
  title: "Benefits",
  type: "array",
  of: [{
    type: "object",
    fields: [
      { name: "icon", title: "Icon Name", type: "string", description: "Lucide icon name (e.g., Clock, Shield, Globe, Package)" },
      { name: "title", title: "Title", type: "string" },
      { name: "description", title: "Description", type: "text", rows: 2 },
    ],
  }],
};

const processStepField = {
  name: "processSteps",
  title: "Process Steps",
  type: "array",
  of: [{
    type: "object",
    fields: [
      { name: "step", title: "Step Number", type: "number" },
      { name: "title", title: "Title", type: "string" },
      { name: "description", title: "Description", type: "text", rows: 2 },
    ],
  }],
};

export const service = {
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "description", title: "Description", type: "text", rows: 3 },
    { name: "icon", title: "Icon Name", type: "string", description: "Lucide icon name (e.g., Plane, Ship, Truck)" },
    { name: "features", title: "Features", type: "array", of: [{ type: "string" }] },
    { name: "order", title: "Display Order", type: "number" },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "content", title: "Page Content", type: "blockContent" },
    benefitField,
    processStepField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
};
