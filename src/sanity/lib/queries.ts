export const serviceQuery = `*[_type == "service"] | order(order asc) {
  _id, title, "slug": slug.current, description, icon, features, order, benefits, processSteps
}`;

export const testimonialQuery = `*[_type == "testimonial"] | order(order asc) {
  _id, name, role, company, content, rating, avatar
}`;

export const blogPostQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id, title, "slug": slug.current, excerpt, image, author, category, tags, publishedAt
}`;

export const faqQuery = `*[_type == "faq"] | order(order asc) {
  _id, question, answer, category, order
}`;

export const careerQuery = `*[_type == "career" && active == true] {
  _id, title, location, type, department, description, requirements
}`;

export const branchQuery = `*[_type == "branch"] | order(order asc) {
  _id, city, country, address, phone, email, hours, image
}`;

export const statisticQuery = `*[_type == "statistic"] | order(order asc) {
  _id, value, suffix, label, icon, order
}`;

export const partnerQuery = `*[_type == "partner"] | order(order asc) {
  _id, name, logo, url
}`;

export const routeQuery = `*[_type == "route"] | order(order asc) {
  _id, origin, destination, method, duration, frequency, description
}`;
