export type ProjectVariant = "space" | "healthcare" | "frentec" | "ropero";

export interface Project {
  slug: string;
  title: string;
  description: string;
  variant: ProjectVariant;
  industry: string;
  tags: string[];
  year: string;
  metrics?: { label: string; value: string }[];
  overview?: string;
}

export const projects: Project[] = [
  {
    slug: "space",
    title: "Space_",
    description: "A Real Estate Property listing platform",
    variant: "space",
    industry: "Real Estate",
    tags: ["Product Design", "Web App", "Design System"],
    year: "2025",
    metrics: [
      { label: "Conversion", value: "+34%" },
      { label: "Engagement", value: "+52%" },
      { label: "Load Time", value: "1.2s" },
    ],
    overview:
      "Space_ is a modern real estate platform designed to simplify property discovery. The project involved creating a scalable design system, intuitive search experience, and immersive property detail pages that drive conversions.",
  },
  {
    slug: "healthcare",
    title: "HealthyCare",
    description: "Healthcare Telemedicine Mobile App",
    variant: "healthcare",
    industry: "Healthcare",
    tags: ["Mobile App", "UX Research", "UI Design"],
    year: "2024",
    metrics: [
      { label: "User Satisfaction", value: "94%" },
      { label: "Appointments", value: "+120%" },
      { label: "Retention", value: "87%" },
    ],
    overview:
      "HealthyCare is a telemedicine app connecting patients with healthcare providers. The design focused on accessibility, trust, and ease of use for an older demographic while maintaining a modern aesthetic.",
  },
  {
    slug: "frentec",
    title: "Frentec",
    description: "Fintech Investment Portfolio Mobile App",
    variant: "frentec",
    industry: "Fintech",
    tags: ["Mobile App", "Data Visualization", "Product Design"],
    year: "2024",
    metrics: [
      { label: "AUM Growth", value: "+68%" },
      { label: "Daily Active", value: "45K" },
      { label: "App Rating", value: "4.8" },
    ],
    overview:
      "Frentec empowers users to manage their investment portfolios with confidence. The design system prioritizes data clarity, real-time updates, and progressive disclosure of complex financial information.",
  },
  {
    slug: "ropero",
    title: "Ropero",
    description: "E-commerce Website",
    variant: "ropero",
    industry: "E-commerce",
    tags: ["E-commerce", "Branding", "Web Design"],
    year: "2023",
    metrics: [
      { label: "Sales", value: "+42%" },
      { label: "Bounce Rate", value: "-28%" },
      { label: "AOV", value: "+19%" },
    ],
    overview:
      "Ropero is a curated fashion e-commerce platform that blends editorial storytelling with seamless shopping. The design emphasizes warm, earthy tones and a sophisticated browsing experience.",
  },
];

export interface NavItem {
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export interface SocialLink {
  href: string;
  label: string;
  icon?: string;
}

export const socialLinks: SocialLink[] = [
  { href: "https://x.com", label: "X" },
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://dribbble.com", label: "Dribbble" },
  { href: "https://behance.net", label: "Behance" },
  { href: "https://instagram.com", label: "Instagram" },
];

export interface WritingPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const writingPosts: WritingPost[] = [
  {
    slug: "design-systems-at-scale",
    title: "Building Design Systems That Scale",
    excerpt:
      "How to create design systems that grow with your product without becoming unwieldy. Lessons from building systems across multiple platforms.",
    date: "2025-12-15",
    readTime: "8 min read",
    tags: ["Design Systems", "Process"],
  },
  {
    slug: "framer-advanced-interactions",
    title: "Advanced Interactions in Framer",
    excerpt:
      "A deep dive into creating complex scroll-driven animations and micro-interactions that feel natural and purposeful.",
    date: "2025-10-22",
    readTime: "6 min read",
    tags: ["Framer", "Animation"],
  },
  {
    slug: "ux-research-fintech",
    title: "UX Research in Fintech: Trust by Design",
    excerpt:
      "How user research shaped the Frentec app and what we learned about building trust through interface design in financial products.",
    date: "2025-08-10",
    readTime: "10 min read",
    tags: ["UX Research", "Fintech"],
  },
];
