export type Locale = "en" | "sw" | "zh" | "ar";

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServiceBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  features: string[];
  benefits?: ServiceBenefit[];
  processSteps?: ServiceProcessStep[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface Branch {
  id: string;
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  coordinates: { lat: number; lng: number };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
}

export interface TrackingEvent {
  id: string;
  status: string;
  location: string;
  description: string;
  date: string;
  completed: boolean;
}

export interface Shipment {
  trackingId: string;
  origin: string;
  destination: string;
  status: "pending" | "in_transit" | "customs" | "delivered" | "exception";
  estimatedDelivery: string;
  currentLocation: string;
  events: TrackingEvent[];
  sender: string;
  receiver: string;
  weight: string;
  service: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  cargoType: string;
  weight: string;
  origin: string;
  destination: string;
  method: "air" | "sea" | "express";
  message?: string;
}

export interface Statistic {
  value: number;
  suffix?: string;
  label: string;
  icon: string;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface Career {
  id: string;
  title: string;
  location: string;
  type: string;
  department: string;
  description: string;
  requirements: string[];
}

export interface Route {
  origin: string;
  destination: string;
  method: "air" | "sea";
  duration: string;
  frequency: string;
  description: string;
}
