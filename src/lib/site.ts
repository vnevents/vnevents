export const SITE = {
  name: "VN Events & Productions",
  shortName: "VN EVENTS",
  tagline: "Crafting Timeless Celebrations",
  phone: ["9100069655", "9912288818", "9160333655"],
  primaryPhone: "919100069655",
  email: "vnevents2@gmail.com",
  website: "www.vnevents.in",
  address: "4-47-6, Beside Won World School, Lawsons Bay Colony, Visakhapatnam - 530017",
  hours: "24 HOURS — All Days",
  whatsapp: "https://wa.me/919100069655",
  whatsappMsg: "Hello VN Events, I would like to inquire about your services.",
  social: {
    facebook: "https://facebook.com/vneventsandproductions",
    instagram: "https://instagram.com/vn_events_productions",
  },
};

export function waLink(message = SITE.whatsappMsg) {
  return `https://wa.me/${SITE.primaryPhone}?text=${encodeURIComponent(message)}`;
}

export const SERVICES = [
  {
    slug: "event-management",
    title: "Event Management",
    short: "End-to-end planning, design and on-the-day coordination for unforgettable moments.",
    features: [
      "Concept & creative direction",
      "Venue scouting & booking",
      "Vendor management & negotiation",
      "Guest experience & hospitality",
      "On-site coordination team",
      "Budgeting & timeline planning",
    ],
  },
  {
    slug: "decor",
    title: "Decor",
    short: "Bespoke floral and theme design that transforms venues into living artworks.",
    features: [
      "Custom theme conceptualisation",
      "Floral installations & garlands",
      "Mandap, stage & entryway design",
      "Lighting & drapery design",
      "Centerpieces & table styling",
      "Eco-friendly setup options",
    ],
  },
  {
    slug: "entertainment",
    title: "Entertainment",
    short: "Live bands, DJs, dancers and celebrity acts to set the perfect mood.",
    features: [
      "Live bands & classical ensembles",
      "Top-tier DJs & MCs",
      "Dance troupes & choreography",
      "Celebrity artist management",
      "Sound & stage design",
      "Custom entertainment programs",
    ],
  },
  {
    slug: "photography",
    title: "Photography & Videography",
    short: "Cinematic storytelling captured by award-winning artists.",
    features: [
      "Candid & traditional photography",
      "Cinematic wedding films",
      "Pre-wedding shoots",
      "Drone & aerial cinematography",
      "Same-day edits",
      "Premium album design",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    short: "Seamless coordination of travel, transport and on-ground operations.",
    features: [
      "Guest travel & accommodation",
      "Transport fleet management",
      "Logistics for destination events",
      "Vendor & equipment coordination",
      "Permits & legal clearances",
      "24/7 ground support",
    ],
  },
  {
    slug: "production-materials-rentals",
    title: "Production Materials & Rentals",
    short: "Premium furniture, lighting and production gear for every scale of event.",
    description: "Our extensive inventory of luxury rentals includes designer sofas, bespoke seating arrangements, premium furnishings, and complete production materials for weddings, corporate events, and large-scale productions.",
    features: [
      "Designer sofas & luxury seating",
      "Bespoke furniture arrangements",
      "Stage & truss systems",
      "Sound, lighting & LED screens",
      "Tents, canopies & flooring",
      "Tableware & premium linens",
      "Outdoor & indoor furnishings",
      "Custom fabrication on demand",
    ],
  },
] as const;

export type Service = (typeof SERVICES)[number];
