import type { HubData, InfoPageData } from "engine";
import { cctvProblems } from "@/data/cctvProblems";
import { cctvGuidesPages } from "@/data/cctvGuides";
import { accessControlGuidesPages } from "@/data/accessControlGuides";
import { perimeterSecurityGuidesPages } from "@/data/perimeterSecurityGuides";
import { dataCablingGuidesPages } from "@/data/dataCablingGuides";
import { securityUpgradesGuidesPages } from "@/data/securityUpgradesGuides";
import { doorEntryGuidesPages } from "@/data/doorEntryGuides";

// Five commercial pillars — see AGENTS.md §3.2 (ownership + commercial-service-first).
export const services = [
  {
    id: "access-control-systems",
    slug: "access-control-systems",
    title: "Access Control Systems",
    titleSingular: "Access Control System",
    shortDescription: "Credential-based access design, installation and maintenance for commercial and public-sector sites.",
    description:
      "We design and install access control systems for offices, hospitals, data centres, warehouses and commercial buildings. From card and fob readers to biometrics and multi-site permissions, we secure who can enter after the door decision—while visitor calling and entry panels sit under Door Entry, and vehicle gates under Perimeter.",
    benefits: [
      "Tailored credentials and permissions for your risk profile",
      "Audit trails and reporting",
      "Scalable for multi-site and future expansion",
      "Works alongside CCTV, Door Entry and cabling",
      "Ongoing support and maintenance",
    ],
    process: [
      "Site survey and requirements review",
      "System design and specification",
      "Installation and commissioning",
      "Staff training and handover",
      "Ongoing maintenance and support",
    ],
    icon: "Lock",
  },
  {
    id: "commercial-cctv",
    slug: "commercial-cctv",
    title: "Commercial CCTV Systems",
    titleSingular: "Commercial CCTV System",
    shortDescription: "Commercial video surveillance systems—design, install, maintain, upgrade and monitor.",
    description:
      "Our commercial CCTV systems practice covers HD and IP camera systems for retail, offices, industrial sites and public buildings. We specify, install, maintain and upgrade systems for surveillance, recording, remote viewing and analytics—with IP as the default technology, not a separate service.",
    benefits: [
      "HD and 4K options with remote viewing",
      "Recording, playback and export for evidence",
      "Analytics and monitoring where specified",
      "Indoor and outdoor coverage",
      "Maintenance, repairs and upgrades",
    ],
    process: [
      "Site survey and camera placement design",
      "Equipment selection and quote",
      "Installation and commissioning",
      "Configuration and remote access setup",
      "Training, documentation and ongoing support",
    ],
    icon: "Camera",
  },
  {
    id: "data-cabling",
    slug: "data-cabling",
    title: "Data Cabling",
    titleSingular: "Data Cabling",
    shortDescription: "Structured cabling, fibre, PoE and cabinets for commercial security and IT networks.",
    description:
      "We design and install the physical network infrastructure that security and IT systems rely on: Cat5e/Cat6/Cat6A, fibre, PoE, patch panels, communications cabinets, testing and certification. Cameras, readers and intercoms consume this plant—they do not own it.",
    benefits: [
      "Standards-based structured and fibre cabling",
      "PoE infrastructure sized for security loads",
      "Cabinet installs, tidy-ups and backbone runs",
      "Testing and certification handover",
      "Supports CCTV, access, door entry and IT",
    ],
    process: [
      "Survey of routes, cabinets and power budget",
      "Cable and PoE specification",
      "Installation, labelling and containment",
      "Testing and certification",
      "Documentation and handover",
    ],
    icon: "Network",
  },
  {
    id: "perimeter-security",
    slug: "perimeter-security",
    title: "Perimeter Security",
    titleSingular: "Perimeter Security",
    shortDescription: "Boundary and vehicle-access security—gates, barriers, detection and site edges.",
    description:
      "We design and install perimeter security for boundaries, yards and vehicle access: gates, barriers, bollards, turnstiles, speed gates, PIR/beam/fence detection and supporting surveillance at the boundary. Door credentials stay under Access Control; visitor panels under Door Entry.",
    benefits: [
      "Vehicle and boundary control hardware",
      "Early intrusion detection",
      "Works with CCTV and access permissions",
      "Suitable for outdoor and industrial sites",
      "Compliance with site requirements",
    ],
    process: [
      "Perimeter survey and risk assessment",
      "Detection and barrier specification",
      "Installation and commissioning",
      "Integration with monitoring or VMS",
      "Testing and handover",
    ],
    icon: "Shield",
  },
  {
    id: "door-entry-intercoms",
    slug: "door-entry-intercoms",
    title: "Door Entry & Intercom Systems",
    titleSingular: "Door Entry & Intercom System",
    shortDescription: "Visitor entry panels and intercoms for commercial and multi-tenant sites.",
    description:
      "We design and install door entry and intercom systems for reception, multi-tenant and office entry: audio, video, GSM and wireless panels that handle external communication with a visitor. Access Control owns authentication and credentials after the entry decision.",
    benefits: [
      "Audio, video, GSM and wireless entry panels",
      "Reception and multi-tenant calling systems",
      "Clear hand-off to access credentials",
      "Repairs, maintenance and upgrades",
      "Works with cabling and CCTV where needed",
    ],
    process: [
      "Entry points and visitor flow review",
      "Panel and handset specification",
      "Installation and commissioning",
      "Integration with locks/access where required",
      "Training and ongoing support",
    ],
    icon: "Video",
  },
];

// Locations: single source of truth in engine; do not redefine in verticals.
export { locations } from "../../../engine/data/locations";

// Stats
export const stats = [
  { value: "500+", label: "Sites Secured" },
  { value: "24/7", label: "Support Available" },
  { value: "30+", label: "Expert Engineers" },
  { value: "99%", label: "Customer Satisfaction" }
];

// Testimonials
export const testimonials = [
  {
    quote: "Mainline Access designed and installed our access control and CCTV across three buildings. Professional from start to finish and the system has been fault-free.",
    author: "James Richardson",
    role: "Facilities Manager",
    company: "London"
  },
  {
    quote: "We needed perimeter security and CCTV for our data centre. Mainline Access delivered on time and integrated everything with our existing systems.",
    author: "Sarah Mitchell",
    role: "Site Manager",
    company: "Reading"
  },
  {
    quote: "We use Mainline Access across our commercial portfolio. Their engineers are knowledgeable and the support is excellent.",
    author: "Michael Chen",
    role: "Property Manager",
    company: "Apex Property Management"
  }
];

// FAQ data
export const faqs = [
  {
    question: "What is included in an access control system?",
    answer: "Access control typically includes door controllers, readers (card, fob or biometric), door strikes or locks, and software for managing users and permissions. We design systems to suit your site size, risk level and integration needs."
  },
  {
    question: "How much does commercial CCTV installation cost?",
    answer: "Costs depend on the number of cameras, resolution, recording storage and any integration with access control or alarms. We provide free, no-obligation quotes after a site survey so you know exactly what to expect."
  },
  {
    question: "Can you integrate with our existing security systems?",
    answer: "Yes. We integrate access control, CCTV and alarms with existing systems where possible, and can recommend upgrades or replacement when needed. We work with major brands and open protocols."
  },
  {
    question: "What areas do you cover?",
    answer: "We operate across London and surrounding areas, including Richmond, Chiswick, Wimbledon, Kingston, Manchester, Birmingham and many more. Contact us to confirm coverage in your location."
  },
  {
    question: "Do you offer maintenance and support?",
    answer: "Yes. We offer planned maintenance contracts and 24/7 support for critical sites. Our engineers can attend for faults, upgrades and expansion as your requirements change."
  },
  {
    question: "What industries do you work with?",
    answer: "We work with hospitals, data centres, warehouses, offices, retail, education and public-sector sites. Each sector has specific requirements and we tailor our solutions accordingly."
  }
];

// Blog posts — imagePrompt must exactly match the blog topic for image regeneration
export const blogPosts = [
  {
    id: "access-control-buying-guide",
    title: "Access Control Buying Guide for Commercial Buildings",
    excerpt: "What to consider when specifying access control for offices, warehouses and multi-site premises.",
    date: "2024-01-15",
    image: "/images/blog/access-control-buying-guide.jpg",
    imagePrompt: "Commercial building entrance with access control keypad and door reader, office or warehouse security, UK, realistic photo",
    category: "Advice"
  },
  {
    id: "cctv-vs-ip-cameras",
    title: "CCTV vs IP Cameras: Which Is Right for Your Site?",
    excerpt: "A comparison of analogue HD and IP camera systems to help you choose the right solution.",
    date: "2024-01-08",
    image: "/images/blog/cctv-vs-ip-cameras.jpg",
    imagePrompt: "CCTV and IP cameras mounted on building exterior, security camera comparison, commercial site surveillance, UK, realistic photo",
    category: "Technical"
  },
  {
    id: "hospital-security-requirements",
    title: "Hospital Security Systems: Requirements and Best Practice",
    excerpt: "Key considerations for access control and CCTV in healthcare environments.",
    date: "2023-12-20",
    image: "/images/blog/hospital-security-requirements.jpg",
    imagePrompt: "Hospital or healthcare building entrance with access control and CCTV, secure reception, UK healthcare security, realistic photo",
    category: "Guides"
  },
  {
    id: "perimeter-security-guide",
    title: "Perimeter Security for Data Centres and Warehouses",
    excerpt: "How to protect boundaries with detection and CCTV integration.",
    date: "2023-12-12",
    image: "/images/blog/perimeter-security-guide.jpg",
    imagePrompt: "Perimeter security: fence line with detection and CCTV cameras, data centre or warehouse boundary, UK, realistic photo",
    category: "Advice"
  },
  {
    id: "security-system-integration",
    title: "Integrating Access Control, CCTV and Alarms",
    excerpt: "Benefits of a unified security platform and what to plan for.",
    date: "2023-12-01",
    image: "/images/blog/security-system-integration.jpg",
    imagePrompt: "Unified security control room or panel showing access control, CCTV and alarms integrated, commercial building, UK, realistic photo",
    category: "Technical"
  },
  {
    id: "commercial-cctv-compliance",
    title: "CCTV Compliance and Data Protection",
    excerpt: "What you need to know about signage, retention and data protection for business CCTV.",
    date: "2023-11-25",
    image: "/images/blog/commercial-cctv-compliance.jpg",
    imagePrompt: "CCTV in use sign and security camera at business entrance, data protection compliant signage, UK commercial CCTV, realistic photo",
    category: "Guides"
  }
];

// Company info (public Twilio inbound; set NEXT_PUBLIC_PHONE_NUMBER in deploy)
const publicPhone = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "").trim();
export const companyInfo = {
  name: "Mainline Access",
  phone: publicPhone,
  email: "info@mainlineaccess.co.uk",
  address: "128 City Road, London, EC1V 2NX",
  hours: "Mon–Fri 8am–6pm, 24/7 emergency callout support",
  social: {
    linkedin: "#",
    twitter: "#",
    facebook: "#"
  }
};

// Why choose us
export const whyChooseUs = [
  {
    title: "24/7 Support",
    description: "Round-the-clock support for contract clients and critical sites.",
    icon: "Siren"
  },
  {
    title: "Integrated Systems",
    description: "Access control, CCTV and alarms designed to work together.",
    icon: "Camera"
  },
  {
    title: "Industry Experience",
    description: "Specialist experience across healthcare, data centres, warehouses and commercial.",
    icon: "Shield"
  },
  {
    title: "Transparent Pricing",
    description: "Honest, upfront quotes with no hidden costs.",
    icon: "PoundSterling"
  },
  {
    title: "Fully Guaranteed",
    description: "All work guaranteed and backed for your peace of mind.",
    icon: "ShieldCheck"
  },
  {
    title: "Local Expertise",
    description: "Experienced across London and the UK for commercial and public-sector sites.",
    icon: "MapPin"
  }
];

// Level 2 = service hubs (/services, /services/[slug]). Level 3 = topic hubs (e.g. /cctv-problems, /cctv-guides). Level 4 = service×location (/[serviceSlug]/[locationId]).
export const hubPages: HubData[] = [
  {
    category: "cctv-problems",
    basePath: "/cctv-problems",
    title: "CCTV Problems",
    subtitle: "Common CCTV issues, causes and how we fix them.",
    metaDescription: "CCTV problems and solutions: blind spots, poor night vision, storage full, remote access. Expert diagnosis and fix from Mainline Access.",
  },
  {
    category: "cctv-guides",
    basePath: "/cctv-guides",
    title: "CCTV Guides",
    subtitle: "Planning, placement, recording and remote viewing for business CCTV.",
    metaDescription: "CCTV guides: planning and placement, recording and retention, remote viewing. Commercial CCTV advice from Mainline Access.",
  },
  {
    category: "access-control-guides",
    basePath: "/access-control-guides",
    title: "Access Control Guides",
    subtitle: "Door vs gate, card vs biometric and system choice for commercial access control.",
    metaDescription: "Access control guides: door and gate systems, card and biometric readers. Commercial access control advice from Mainline Access.",
  },
  {
    category: "perimeter-security-guides",
    basePath: "/perimeter-security-guides",
    title: "Perimeter Security Guides",
    subtitle: "Detection types and CCTV integration for boundaries and outdoor areas.",
    metaDescription: "Perimeter security guides: detection types, CCTV integration. Commercial perimeter security from Mainline Access.",
  },
  {
    category: "data-cabling-guides",
    basePath: "/data-cabling-guides",
    title: "Data Cabling Guides",
    subtitle: "Structured cabling and PoE for CCTV and access control.",
    metaDescription: "Data cabling guides: structured cabling, PoE for CCTV and access control. Installation advice from Mainline Access.",
  },
  {
    category: "security-upgrades",
    basePath: "/security-upgrades",
    title: "Security System Upgrades",
    subtitle: "Analogue to IP CCTV, analytics and system upgrades.",
    metaDescription: "Security upgrade guides: analogue to IP CCTV, analytics and system upgrades. Commercial security from Mainline Access.",
  },
  {
    category: "door-entry-guides",
    basePath: "/door-entry-guides",
    title: "Door Entry Guides",
    subtitle: "Visitor panels, intercoms and commercial door entry systems.",
    metaDescription: "Door entry guides: video and audio intercoms, GSM panels, multi-tenant entry. Commercial door entry from Mainline Access.",
  },
];

function problemDataToInfoPageData(p: { slug: string; title: string; causes: string; howFixed: string; whenToCall: string; ctaMessage: string; relatedServiceSlugs: string[] }): InfoPageData {
  return {
    slug: p.slug,
    title: p.title,
    metaDescription: p.causes.slice(0, 155) + (p.causes.length > 155 ? "..." : ""),
    intro: p.causes,
    signs: [],
    diagnosis: p.howFixed,
    resolution: p.whenToCall,
    ctaText: p.ctaMessage,
    relatedServices: p.relatedServiceSlugs,
  };
}

export const getCategoryPages = (category: string): InfoPageData[] => {
  switch (category) {
    case "cctv-problems":
      return cctvProblems.map(problemDataToInfoPageData);
    case "cctv-guides":
      return cctvGuidesPages;
    case "access-control-guides":
      return accessControlGuidesPages;
    case "perimeter-security-guides":
      return perimeterSecurityGuidesPages;
    case "data-cabling-guides":
      return dataCablingGuidesPages;
    case "security-upgrades":
      return securityUpgradesGuidesPages;
    case "door-entry-guides":
      return doorEntryGuidesPages;
    default:
      return [];
  }
};

export const getHubData = (category: string): HubData | undefined =>
  hubPages.find((h) => h.category === category);

const ACCESS_SERVICE_TO_TOPIC_CATEGORIES: Record<string, string[]> = {
  "access-control-systems": ["access-control-guides", "door-entry-guides", "data-cabling-guides"],
  "commercial-cctv": ["cctv-problems", "cctv-guides", "security-upgrades"],
  "data-cabling": ["data-cabling-guides", "cctv-guides"],
  "perimeter-security": ["perimeter-security-guides", "cctv-guides"],
  "door-entry-intercoms": ["door-entry-guides", "access-control-guides"],
};

const MAX_TOPIC_LINKS = 6;
const MAX_PER_CATEGORY = 2;

export function getRelevantTopicsForService(serviceSlug: string): { title: string; href: string }[] {
  const categories = ACCESS_SERVICE_TO_TOPIC_CATEGORIES[serviceSlug];
  if (!categories?.length) return [];
  const out: { title: string; href: string }[] = [];
  for (const category of categories) {
    const hub = getHubData(category);
    const pages = getCategoryPages(category);
    if (!hub || !pages.length) continue;
    const taken = pages.slice(0, MAX_PER_CATEGORY);
    for (const page of taken) {
      out.push({ title: page.title, href: `${hub.basePath}/${page.slug}` });
      if (out.length >= MAX_TOPIC_LINKS) return out;
    }
  }
  return out;
}

export const categoryImages: Record<string, string> = {
  "access-control-systems": "access-control-systems",
  "commercial-cctv": "commercial-cctv",
  "data-cabling": "data-cabling",
  "perimeter-security": "perimeter-security",
  "door-entry-intercoms": "door-entry-intercoms",
  "cctv-problems": "commercial-cctv",
  "cctv-guides": "commercial-cctv",
  "access-control-guides": "access-control-systems",
  "perimeter-security-guides": "perimeter-security",
  "data-cabling-guides": "data-cabling",
  "security-upgrades": "commercial-cctv",
  "door-entry-guides": "door-entry-intercoms",
};

export const categoryAltText: Record<string, string> = {
  "access-control-systems": "Access control system installation for commercial premises",
  "commercial-cctv": "Commercial CCTV systems installation",
  "data-cabling": "Data cabling and structured network installation",
  "perimeter-security": "Perimeter security systems",
  "door-entry-intercoms": "Door entry and intercom systems",
  "cctv-problems": "CCTV problems and solutions",
  "cctv-guides": "CCTV planning and installation guides",
  "access-control-guides": "Access control guides",
  "perimeter-security-guides": "Perimeter security guides",
  "data-cabling-guides": "Data cabling for security systems",
  "security-upgrades": "Security system upgrades",
  "door-entry-guides": "Door entry and intercom guides",
};
