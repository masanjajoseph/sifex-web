export const career = {
  name: "career",
  title: "Careers",
  type: "document",
  fields: [
    { name: "title", title: "Job Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "location", title: "Location", type: "string" },
    { name: "type", title: "Employment Type", type: "string", options: { list: ["Full-time", "Part-time", "Contract", "Internship"] } },
    { name: "department", title: "Department", type: "string" },
    { name: "description", title: "Description", type: "text", rows: 3 },
    { name: "requirements", title: "Requirements", type: "array", of: [{ type: "string" }] },
    { name: "active", title: "Active", type: "boolean", initialValue: true },
  ],
};
