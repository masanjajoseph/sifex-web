import type { Service, Testimonial, Statistic, Branch, FAQItem, BlogPost, Partner, Route, NavItem, Career } from "@/types";

export const COMPANY = {
  name: "SIFEX",
  tagline: "International Shipping & Logistics",
  description: "Sifex is an International Shipping Company that offers high quality air transport and sea freight services from Guangzhou China and Dubai to Dar es Salaam and Zanzibar in Tanzania.",
  founded: 2018,
  employees: "50+",
  offices: 3,
};

export const CONTACT = {
  tanzania: { address: "Kipawa, Ilala, Dar es Salaam, Tanzania", phone: "+255 688 930 963", email: "info@sifex.co.tz" },
  china: { phone: "+86 19578215520" },
  dubai: { phone: "+971 50 572 7664" },
  whatsapp: "+255 688 930 963",
  email: "info@sifex.co.tz",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", children: [
    { label: "Air Cargo", href: "/services/air-cargo" },
    { label: "Sea Freight", href: "/services/sea-freight" },
    { label: "China Shipping", href: "/services/china-shipping" },
    { label: "Dubai Shipping", href: "/services/dubai-shipping" },
    { label: "Zanzibar Delivery", href: "/services/zanzibar-delivery" },
  ]},
  { label: "Tracking", href: "/tracking" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: Service[] = [
  {
    id: "air-cargo",
    title: "Air Cargo",
    description: "Fast and reliable air freight services from China and Dubai to Tanzania with real-time tracking.",
    icon: "Plane",
    href: "/services/air-cargo",
    features: ["Express delivery", "Real-time tracking", "Customs clearance", "Door-to-door", "Insurance available", "Priority handling"],
    benefits: [
      { icon: "Clock", title: "Fast Transit", description: "3-5 business days from China to Tanzania, 2-3 days from Dubai." },
      { icon: "Shield", title: "Secure Handling", description: "Premium handling for sensitive and high-value cargo." },
      { icon: "Globe", title: "Global Network", description: "Major airline partnerships for extensive route coverage." },
      { icon: "Package", title: "Real-time Tracking", description: "24/7 tracking and status updates for your shipment." },
    ],
    processSteps: [
      { step: 1, title: "Booking", description: "Schedule your air freight shipment online or via phone." },
      { step: 2, title: "Pickup", description: "We collect cargo from your location in China or Dubai." },
      { step: 3, title: "Export Customs", description: "Professional handling of export documentation." },
      { step: 4, title: "Flight", description: "Direct air freight to Dar es Salaam or Zanzibar." },
      { step: 5, title: "Import Clearance", description: "Fast-track customs clearance in Tanzania." },
      { step: 6, title: "Delivery", description: "Final delivery to your doorstep." },
    ],
  },
  {
    id: "sea-freight",
    title: "Sea Freight",
    description: "Cost-effective ocean freight solutions for bulk cargo from Guangzhou to Dar es Salaam.",
    icon: "Ship",
    href: "/services/sea-freight",
    features: ["Full container load", "Less container load", "Bulk cargo", "Port to port", "Customs brokerage", "Cargo insurance"],
    benefits: [
      { icon: "Package", title: "Bulk Capacity", description: "Ideal for large volumes and heavy cargo shipments." },
      { icon: "Clock", title: "Regular Schedules", description: "Weekly and bi-weekly sailings from China and Dubai." },
      { icon: "Shield", title: "Cargo Protection", description: "Professional containerization and insurance options." },
      { icon: "Globe", title: "Port-to-Port", description: "Direct service to Dar es Salaam port with efficient handling." },
    ],
    processSteps: [
      { step: 1, title: "Consultation", description: "Discuss your cargo requirements and get expert advice." },
      { step: 2, title: "Booking", description: "Reserve container space on the next available vessel." },
      { step: 3, title: "Container Loading", description: "Professional loading and containerization of cargo." },
      { step: 4, title: "Ocean Transit", description: "Secure ocean freight to Dar es Salaam port." },
      { step: 5, title: "Customs Clearance", description: "Complete import documentation and clearance." },
      { step: 6, title: "Inland Delivery", description: "Transport from port to your final destination." },
    ],
  },
  {
    id: "express",
    title: "Express Courier",
    description: "Premium express courier service for urgent documents and parcels across international borders.",
    icon: "Zap",
    href: "/services/air-cargo",
    features: ["Same day pickup", "Express delivery", "Track & trace", "Package protection", "Signature on delivery", "SMS notifications"],
    benefits: [
      { icon: "Zap", title: "Lightning Fast", description: "Same-day pickup and express delivery for urgent shipments." },
      { icon: "Shield", title: "Package Protection", description: "Full insurance coverage for all express shipments." },
      { icon: "Globe", title: "Global Reach", description: "International express delivery from China and Dubai to Tanzania." },
      { icon: "CheckCircle", title: "Signature Delivery", description: "Secure delivery with signature confirmation and notifications." },
    ],
    processSteps: [
      { step: 1, title: "Request", description: "Schedule your express pickup online or via phone." },
      { step: 2, title: "Pickup", description: "We collect your package within hours." },
      { step: 3, title: "Sorting", description: "Express sorting and routing at our hub." },
      { step: 4, title: "Transit", description: "Priority handling throughout the journey." },
      { step: 5, title: "Clearance", description: "Express customs clearance upon arrival." },
      { step: 6, title: "Delivery", description: "Last-mile delivery with real-time tracking." },
    ],
  },
  {
    id: "door-to-door",
    title: "Door-to-Door",
    description: "Complete door-to-door logistics solution from sender's location to final destination.",
    icon: "Truck",
    href: "/services",
    features: ["Pickup from source", "Customs handling", "Last-mile delivery", "Real-time updates", "Dedicated support", "Flexible scheduling"],
  },
  {
    id: "consolidation",
    title: "Cargo Consolidation",
    description: "Smart cargo consolidation services to optimize shipping costs for smaller shipments.",
    icon: "Package",
    href: "/services",
    features: ["Cost sharing", "Regular schedules", "Warehousing", "Inventory management", "Quality checks", "Consolidated tracking"],
  },
  {
    id: "import",
    title: "Import Logistics",
    description: "End-to-end import logistics management from China and Dubai to Tanzania.",
    icon: "Globe",
    href: "/services",
    features: ["Supplier coordination", "Documentation", "Customs clearance", "Tax calculation", "Delivery planning", "Compliance checks"],
  },
];

export const ROUTES: Route[] = [
  { origin: "Guangzhou, China", destination: "Dar es Salaam, Tanzania", method: "air", duration: "3-5 days", frequency: "Weekly", description: "Direct air freight from Guangzhou to Dar es Salaam with express customs clearance." },
  { origin: "Guangzhou, China", destination: "Dar es Salaam, Tanzania", method: "sea", duration: "18-25 days", frequency: "Bi-weekly", description: "Regular sea freight services from Guangzhou port to Dar es Salaam port." },
  { origin: "Dubai, UAE", destination: "Dar es Salaam, Tanzania", method: "air", duration: "2-3 days", frequency: "Daily", description: "Premium air freight from Dubai to Dar es Salaam with priority handling." },
  { origin: "Dubai, UAE", destination: "Dar es Salaam, Tanzania", method: "sea", duration: "10-15 days", frequency: "Weekly", description: "Efficient sea freight from Dubai to Dar es Salaam for bulk shipments." },
  { origin: "Guangzhou, China", destination: "Zanzibar, Tanzania", method: "air", duration: "4-6 days", frequency: "Weekly", description: "Air cargo service from Guangzhou to Zanzibar via Dar es Salaam." },
  { origin: "Dubai, UAE", destination: "Zanzibar, Tanzania", method: "air", duration: "3-4 days", frequency: "Weekly", description: "Air freight from Dubai to Zanzibar with seamless island delivery." },
];

export const STATISTICS: Statistic[] = [
  { value: 5000, suffix: "+", label: "Shipments Delivered", icon: "Package" },
  { value: 98, suffix: "%", label: "Success Rate", icon: "CheckCircle" },
  { value: 3, suffix: "", label: "Global Offices", icon: "Building2" },
  { value: 50, suffix: "+", label: "Team Members", icon: "Users" },
  { value: 12, suffix: "+", label: "Years Experience", icon: "Clock" },
  { value: 1000, suffix: "+", label: "Happy Clients", icon: "Heart" },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: "1", name: "Ahmed Juma", role: "Business Owner", company: "Juma Enterprises", content: "Sifex has transformed our import business. Their air cargo service from Dubai is incredibly fast and reliable. We've never had a delayed shipment.", rating: 5 },
  { id: "2", name: "Maria Shao", role: "Operations Manager", company: "Shao Industries", content: "The sea freight consolidation from Guangzhou saved us 40% on shipping costs. The team handles all customs paperwork professionally.", rating: 5 },
  { id: "3", name: "Hassan Ali", role: "E-commerce Founder", company: "ZanShop", content: "Door-to-door delivery to Zanzibar has never been easier. Sifex handles everything from China straight to our warehouse in Stone Town.", rating: 5 },
  { id: "4", name: "Grace Mwangi", role: "Procurement Lead", company: "East African Traders", content: "Their tracking system is world-class. I can see exactly where my cargo is at any moment. Excellent customer service too.", rating: 4 },
  { id: "5", name: "Zhang Wei", role: "Export Manager", company: "Guangzhou Exports", content: "Working with Sifex has been seamless. They understand both the Chinese and Tanzanian markets perfectly. Highly recommended.", rating: 5 },
  { id: "6", name: "Aisha Mbwana", role: "Shop Owner", company: "Aisha Collections", content: "Express courier service is amazing. My packages from Dubai arrive in Dar es Salaam within 3 days every time.", rating: 5 },
];

export const BRANCHES: Branch[] = [
  { id: "dar", city: "Dar es Salaam", country: "Tanzania", address: "Kipawa, Ilala, Dar es Salaam, Tanzania", phone: "+255 688 930 963", email: "info@sifex.co.tz", hours: "Mon-Sat: 8:00 AM - 6:00 PM", coordinates: { lat: -6.7924, lng: 39.2083 } },
  { id: "guangzhou", city: "Guangzhou", country: "China", address: "Guangzhou, China", phone: "+86 19578215520", email: "china@sifex.co.tz", hours: "Mon-Fri: 9:00 AM - 6:00 PM", coordinates: { lat: 23.1291, lng: 113.2644 } },
  { id: "dubai", city: "Dubai", country: "UAE", address: "Dubai, UAE", phone: "+971 50 572 7664", email: "dubai@sifex.co.tz", hours: "Mon-Fri: 9:00 AM - 7:00 PM", coordinates: { lat: 25.2048, lng: 55.2708 } },
];

export const FAQS: FAQItem[] = [
  { id: "1", question: "How long does air cargo take from China to Tanzania?", answer: "Air cargo from Guangzhou to Dar es Salaam typically takes 3-5 business days including customs clearance.", category: "Shipping" },
  { id: "2", question: "What is the transit time for sea freight from China?", answer: "Sea freight from Guangzhou to Dar es Salaam takes approximately 18-25 days depending on weather and port conditions.", category: "Shipping" },
  { id: "3", question: "Do you offer door-to-door delivery?", answer: "Yes! We provide comprehensive door-to-door delivery services from China and Dubai to any address in Tanzania mainland and Zanzibar.", category: "Services" },
  { id: "4", question: "How can I track my shipment?", answer: "You can track your shipment anytime using our online tracking system on this website. Enter your tracking number on the Tracking page.", category: "Tracking" },
  { id: "5", question: "What documents are required for international shipping?", answer: "Required documents include commercial invoice, packing list, bill of lading/airway bill, and certificate of origin. Our team will guide you through the process.", category: "Documentation" },
  { id: "6", question: "Do you ship to Zanzibar?", answer: "Absolutely! We offer regular air and sea freight services to Zanzibar with door-to-door delivery available.", category: "Services" },
  { id: "7", question: "What items are restricted from shipping?", answer: "Hazardous materials, illegal substances, weapons, and perishable items without proper documentation are restricted. Contact us for a complete list.", category: "Policies" },
  { id: "8", question: "How do I get a shipping quote?", answer: "Use our online quote calculator or contact us directly. We'll provide a competitive rate based on your cargo type, weight, and destination.", category: "Pricing" },
  { id: "9", question: "Do you offer cargo insurance?", answer: "Yes, we offer comprehensive cargo insurance options to protect your shipment during transit.", category: "Services" },
  { id: "10", question: "What payment methods do you accept?", answer: "We accept bank transfers, mobile money (M-Pesa), and other payment methods depending on the service.", category: "Pricing" },
];

export const BLOG_POSTS: BlogPost[] = [
  { id: "1", title: "Complete Guide to Importing from China to Tanzania", excerpt: "Learn everything you need to know about importing goods from China to Tanzania, including documentation, costs, and shipping methods.", content: "Full article content here...", image: "/images/blog-import-guide.jpg", author: "SIFEX Team", date: "2025-12-15", category: "Import Guide", tags: ["China", "Import", "Guide"] },
  { id: "2", title: "Air Freight vs Sea Freight: Which is Right for Your Business?", excerpt: "Compare the costs, transit times, and benefits of air freight versus sea freight for your international shipping needs.", content: "Full article content here...", image: "/images/blog-air-vs-sea.jpg", author: "SIFEX Team", date: "2025-11-28", category: "Shipping Tips", tags: ["Air Freight", "Sea Freight", "Comparison"] },
  { id: "3", title: "Understanding Customs Clearance in Tanzania", excerpt: "A comprehensive overview of Tanzania customs procedures, duties, and documentation requirements for importers.", content: "Full article content here...", image: "/images/blog-customs.jpg", author: "SIFEX Team", date: "2025-11-10", category: "Customs", tags: ["Customs", "Tanzania", "Documentation"] },
  { id: "4", title: "Top 10 Products to Import from Dubai to Tanzania", excerpt: "Discover the most profitable products to import from Dubai to Tanzania and how Sifex can help with logistics.", content: "Full article content here...", image: "/images/blog-dubai-imports.jpg", author: "SIFEX Team", date: "2025-10-22", category: "Market Insights", tags: ["Dubai", "Import", "Products"] },
  { id: "5", title: "Zanzibar Shipping: Complete Logistics Guide", excerpt: "Everything you need to know about shipping to Zanzibar island, including port information and delivery options.", content: "Full article content here...", image: "/images/blog-zanzibar.jpg", author: "SIFEX Team", date: "2025-10-05", category: "Destination Guide", tags: ["Zanzibar", "Island", "Delivery"] },
  { id: "6", title: "How to Reduce International Shipping Costs", excerpt: "Practical tips and strategies to minimize your international shipping expenses without compromising on quality.", content: "Full article content here...", image: "/images/blog-shipping-costs.jpg", author: "SIFEX Team", date: "2025-09-18", category: "Cost Saving", tags: ["Costs", "Tips", "Savings"] },
];

export const CAREERS: Career[] = [
  { id: "1", title: "Logistics Manager", location: "Dar es Salaam", type: "Full-time", department: "Operations", description: "Lead our logistics operations team in Dar es Salaam, managing end-to-end shipment coordination.", requirements: ["5+ years logistics experience", "Supply chain management degree", "Leadership skills", "English & Swahili fluency"] },
  { id: "2", title: "Customer Service Representative", location: "Dar es Salaam", type: "Full-time", department: "Customer Support", description: "Provide exceptional customer service to our clients, handling inquiries and shipment tracking.", requirements: ["2+ years customer service", "Excellent communication", "Multilingual preferred", "Computer proficiency"] },
  { id: "3", title: "Operations Coordinator", location: "Guangzhou", type: "Full-time", department: "Operations", description: "Coordinate shipments from our Guangzhou office, working with suppliers and carriers.", requirements: ["3+ years logistics experience", "Chinese & English fluency", "Supplier management", "Problem-solving skills"] },
  { id: "4", title: "Sales Executive", location: "Dar es Salaam", type: "Full-time", department: "Sales", description: "Drive business growth by acquiring new clients and maintaining relationships with existing ones.", requirements: ["3+ years B2B sales", "Logistics industry knowledge", "Strong negotiation skills", "Target-oriented"] },
  { id: "5", title: "Warehouse Supervisor", location: "Dar es Salaam", type: "Full-time", department: "Warehouse", description: "Oversee warehouse operations including receiving, storage, and dispatch of cargo.", requirements: ["4+ years warehouse experience", "Inventory management", "Team leadership", "Safety certification"] },
];

export const PARTNERS: Partner[] = [
  { name: "Emirates SkyCargo", logo: "/images/partner-1.svg" },
  { name: "Maersk", logo: "/images/partner-2.svg" },
  { name: "China Southern Airlines", logo: "/images/partner-3.svg" },
  { name: "DP World", logo: "/images/partner-4.svg" },
  { name: "Tanzania Ports Authority", logo: "/images/partner-5.svg" },
  { name: "Guangzhou Port", logo: "/images/partner-6.svg" },
];

export const SERVICES_FEATURES = [
  { icon: "Shield", title: "Secure Handling", description: "Your cargo is handled with utmost care and security throughout the journey." },
  { icon: "Clock", title: "Fast Delivery", description: "Time-critical shipments delivered within promised timelines." },
  { icon: "Globe", title: "Global Network", description: "Extensive network across China, Dubai, and Tanzania." },
  { icon: "HeadphonesIcon", title: "24/7 Support", description: "Round-the-clock customer support for all your shipping needs." },
  { icon: "FileText", title: "Documentation Help", description: "Complete assistance with customs documentation and procedures." },
  { icon: "TrendingUp", title: "Competitive Rates", description: "Best-in-class pricing without compromising on service quality." },
];

export const PROCESS_STEPS = [
  { step: 1, title: "Request Quote", description: "Get a free quote for your shipment online or via phone." },
  { step: 2, title: "Book Shipment", description: "Schedule your shipment and we'll handle the rest." },
  { step: 3, title: "Pick Up Cargo", description: "We collect your cargo from the source location." },
  { step: 4, title: "Customs Clearance", description: "Professional handling of all customs documentation." },
  { step: 5, title: "Transport", description: "Your cargo is shipped via air or sea to destination." },
  { step: 6, title: "Door Delivery", description: "Final delivery to your doorstep anywhere in Tanzania." },
];
