import { client } from "@/sanity/lib/client";
import {
  serviceQuery, testimonialQuery, blogPostQuery, faqQuery,
  careerQuery, branchQuery, statisticQuery, partnerQuery, routeQuery,
} from "@/sanity/lib/queries";
import {
  SERVICES, TESTIMONIALS, BLOG_POSTS, FAQS, CAREERS,
  BRANCHES, STATISTICS, PARTNERS, ROUTES,
} from "@/constants";
import type {
  Service, Testimonial, BlogPost, FAQItem, Career,
  Branch, Statistic, Partner, Route,
} from "@/types";

function isSanityConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "your-project-id"
  );
}

export async function fetchServices(): Promise<Service[]> {
  try {
    if (!isSanityConfigured()) return SERVICES;
    const data = await client.fetch(serviceQuery);
    if (data && data.length > 0) return mapServices(data);
    return SERVICES;
  } catch {
    return SERVICES;
  }
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  try {
    if (!isSanityConfigured()) return TESTIMONIALS;
    const data = await client.fetch(testimonialQuery);
    if (data && data.length > 0) return mapTestimonials(data);
    return TESTIMONIALS;
  } catch {
    return TESTIMONIALS;
  }
}

export async function fetchFAQs(): Promise<FAQItem[]> {
  try {
    if (!isSanityConfigured()) return FAQS;
    const data = await client.fetch(faqQuery);
    if (data && data.length > 0) return mapFAQs(data);
    return FAQS;
  } catch {
    return FAQS;
  }
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    if (!isSanityConfigured()) return BLOG_POSTS;
    const data = await client.fetch(blogPostQuery);
    if (data && data.length > 0) return mapBlogPosts(data);
    return BLOG_POSTS;
  } catch {
    return BLOG_POSTS;
  }
}

export async function fetchCareers(): Promise<Career[]> {
  try {
    if (!isSanityConfigured()) return CAREERS;
    const data = await client.fetch(careerQuery);
    if (data && data.length > 0) return mapCareers(data);
    return CAREERS;
  } catch {
    return CAREERS;
  }
}

export async function fetchBranches(): Promise<Branch[]> {
  try {
    if (!isSanityConfigured()) return BRANCHES;
    const data = await client.fetch(branchQuery);
    if (data && data.length > 0) return mapBranches(data);
    return BRANCHES;
  } catch {
    return BRANCHES;
  }
}

export async function fetchStatistics(): Promise<Statistic[]> {
  try {
    if (!isSanityConfigured()) return STATISTICS;
    const data = await client.fetch(statisticQuery);
    if (data && data.length > 0) return mapStatistics(data);
    return STATISTICS;
  } catch {
    return STATISTICS;
  }
}

export async function fetchPartners(): Promise<Partner[]> {
  try {
    if (!isSanityConfigured()) return PARTNERS;
    const data = await client.fetch(partnerQuery);
    if (data && data.length > 0) return mapPartners(data);
    return PARTNERS;
  } catch {
    return PARTNERS;
  }
}

export async function fetchRoutes(): Promise<Route[]> {
  try {
    if (!isSanityConfigured()) return ROUTES;
    const data = await client.fetch(routeQuery);
    if (data && data.length > 0) return mapRoutes(data);
    return ROUTES;
  } catch {
    return ROUTES;
  }
}

function mapServices(data: any[]): Service[] {
  return data.map((item: any) => ({
    id: item._id || item.title?.toLowerCase().replace(/\s+/g, "-"),
    title: item.title || "",
    description: item.description || "",
    icon: item.icon || "Package",
    href: item.slug ? `/services/${item.slug}` : "/services",
    features: item.features || [],
    benefits: item.benefits?.length ? item.benefits : undefined,
    processSteps: item.processSteps?.length ? item.processSteps : undefined,
  }));
}

function mapTestimonials(data: any[]): Testimonial[] {
  return data.map((item: any) => ({
    id: item._id,
    name: item.name || "",
    role: item.role || "",
    company: item.company || "",
    content: item.content || "",
    rating: item.rating || 5,
    avatar: item.avatar,
  }));
}

function mapBlogPosts(data: any[]): BlogPost[] {
  return data.map((item: any) => ({
    id: item._id,
    title: item.title || "",
    excerpt: item.excerpt || "",
    content: "",
    image: item.image || "",
    author: item.author || "",
    date: item.publishedAt || "",
    category: item.category || "",
    tags: item.tags || [],
  }));
}

function mapFAQs(data: any[]): FAQItem[] {
  return data.map((item: any) => ({
    id: item._id,
    question: item.question || "",
    answer: item.answer || "",
    category: item.category || "General",
  }));
}

function mapCareers(data: any[]): Career[] {
  return data.map((item: any) => ({
    id: item._id,
    title: item.title || "",
    location: item.location || "",
    type: item.type || "Full-time",
    department: item.department || "",
    description: item.description || "",
    requirements: item.requirements || [],
  }));
}

function mapBranches(data: any[]): Branch[] {
  return data.map((item: any) => ({
    id: item._id,
    city: item.city || "",
    country: item.country || "",
    address: item.address || "",
    phone: item.phone || "",
    email: item.email || "",
    hours: item.hours || "",
    coordinates: { lat: 0, lng: 0 },
  }));
}

function mapStatistics(data: any[]): Statistic[] {
  return data.map((item: any) => ({
    value: item.value || 0,
    suffix: item.suffix || "",
    label: item.label || "",
    icon: item.icon || "Package",
  }));
}

function mapPartners(data: any[]): Partner[] {
  return data.map((item: any) => ({
    name: item.name || "",
    logo: item.logo || "",
  }));
}

function mapRoutes(data: any[]): Route[] {
  return data.map((item: any) => ({
    origin: item.origin || "",
    destination: item.destination || "",
    method: item.method || "sea",
    duration: item.duration || "",
    frequency: item.frequency || "",
    description: item.description || "",
  }));
}
