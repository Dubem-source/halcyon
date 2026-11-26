const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Halcyon",
  full: "Halcyon Studio",
  email: "hello@halcyon.studio",
  city: "Lagos · Remote",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "X / Twitter", href: "#" },
    { label: "Dribbble", href: "#" },
  ],
};

export const images = {
  hero: u("1522071820081-009f0129c71c", 2200),
  about: u("1519389950473-47ba0277781c", 2200),
  avatars: [
    u("1573496359142-b8d87734a5a2", 200),
    u("1507003211169-0a1dd7228f2d", 200),
    u("1494790108377-be9c29b29330", 200),
  ],
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  services: string[];
  image: string;
  summary: string;
};

export const projects: Project[] = [
  {
    slug: "aurora",
    title: "Aurora Watches",
    category: "Brand identity · E-commerce",
    year: "2026",
    client: "Aurora Timepieces",
    services: ["Brand strategy", "Identity", "Shopify build"],
    image: u("1523275335684-37898b6baf30"),
    summary:
      "A heritage watchmaker wanted to feel modern without losing its soul. We rebuilt the identity around craft, then shipped a storefront that sells the story as much as the product.",
  },
  {
    slug: "pulse",
    title: "Pulse",
    category: "Mobile app design",
    year: "2026",
    client: "Pulse Health",
    services: ["Product design", "Design system", "Motion"],
    image: u("1511707171634-5f897ff02aa9"),
    summary:
      "A wellness app with a calm, confident interface. Every transition was prototyped in motion first, so the final build feels alive without ever getting in the way.",
  },
  {
    slug: "northgate",
    title: "Northgate",
    category: "Architecture studio website",
    year: "2025",
    client: "Northgate Architects",
    services: ["Web design", "Next.js build", "Art direction"],
    image: u("1486406146926-c627a92ad1ab"),
    summary:
      "A portfolio site that lets the buildings speak. Large imagery, quiet typography and page transitions that feel like walking from room to room.",
  },
  {
    slug: "ferro",
    title: "Ferro",
    category: "Retail experience",
    year: "2025",
    client: "Ferro Home",
    services: ["Retail concept", "Signage", "Campaign"],
    image: u("1441986300917-64674bd600d8"),
    summary:
      "From a single flagship concept to a repeatable store system. We designed the space, the signage and the launch campaign as one connected story.",
  },
  {
    slug: "sonic",
    title: "Sonic Labs",
    category: "Product launch campaign",
    year: "2025",
    client: "Sonic Labs",
    services: ["Campaign", "Content", "Launch site"],
    image: u("1505740420928-5e560c06d30e"),
    summary:
      "A launch campaign built around one idea: sound you can see. A teaser sequence, a launch site and a content system the in-house team still uses today.",
  },
  {
    slug: "kora",
    title: "Kora",
    category: "Visual identity",
    year: "2024",
    client: "Kora Collective",
    services: ["Naming", "Identity", "Guidelines"],
    image: u("1561070791-2526d30994b5"),
    summary:
      "A bold, colour-led identity for a creative collective. A flexible system of shapes, a custom wordmark and guidelines that make the brand easy to extend.",
  },
];

export const services = [
  {
    title: "Brand strategy",
    text: "Positioning, naming and messaging that gives your brand a point of view, and your team something clear to rally behind.",
    tags: ["Research", "Positioning", "Naming", "Messaging"],
  },
  {
    title: "Identity & design",
    text: "Logos, typography, colour and full design systems. Identities built to look sharp on day one and stay consistent at scale.",
    tags: ["Logo", "Typography", "Guidelines", "Packaging"],
  },
  {
    title: "Web & product",
    text: "Fast, accessible websites and apps built with Next.js. Designed and developed together, so nothing gets lost in handoff.",
    tags: ["UI/UX", "Next.js", "E-commerce", "CMS"],
  },
  {
    title: "Motion & content",
    text: "Launch films, social content and interface motion that turn static brands into things people actually remember.",
    tags: ["Motion", "Video", "Social", "Photography"],
  },
];

export const clients = ["Aurora", "Pulse", "Northgate", "Ferro", "Sonic Labs", "Kora", "Lumen", "Atlas"];

export const stats = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 14, suffix: "", label: "Countries served" },
  { value: 9, suffix: "", label: "Years in business" },
  { value: 98, suffix: "%", label: "Clients who return" },
];

export const testimonials = [
  {
    quote:
      "Halcyon didn't just redesign our brand. They changed how our whole team talks about what we do.",
    name: "Amara Okafor",
    role: "CEO, Pulse Health",
  },
  {
    quote:
      "The fastest, most thoughtful agency we have worked with. The site launched early and our conversion rate doubled.",
    name: "Daniel Reyes",
    role: "Founder, Aurora Timepieces",
  },
  {
    quote:
      "They care about the details nobody notices, and that is exactly why the result feels so effortless.",
    name: "Lena Fischer",
    role: "Creative Director, Northgate",
  },
];
