"use client";

import { createContext, useContext } from "react";
import type { Service, Testimonial, FAQItem, Career, Branch, Statistic, Partner, Route, BlogPost } from "@/types";
import {
  SERVICES, TESTIMONIALS, FAQS, CAREERS, BRANCHES,
  STATISTICS, PARTNERS, ROUTES, BLOG_POSTS,
} from "@/constants";

interface CMSData {
  services: Service[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  careers: Career[];
  branches: Branch[];
  statistics: Statistic[];
  partners: Partner[];
  routes: Route[];
  blogPosts: BlogPost[];
}

const defaultData: CMSData = {
  services: SERVICES,
  testimonials: TESTIMONIALS,
  faqs: FAQS,
  careers: CAREERS,
  branches: BRANCHES,
  statistics: STATISTICS,
  partners: PARTNERS,
  routes: ROUTES,
  blogPosts: BLOG_POSTS,
};

const CMSContext = createContext<CMSData>(defaultData);

export function CMSProvider({ data, children }: { data?: Partial<CMSData>; children: React.ReactNode }) {
  const merged: CMSData = { ...defaultData, ...data };
  return <CMSContext.Provider value={merged}>{children}</CMSContext.Provider>;
}

export function useCMSData() {
  return useContext(CMSContext);
}
