export const business = {
  name: "Escape Landscapes",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
  freeConsultation: process.env.NEXT_PUBLIC_FREE_CONSULTATION === "true",
  // Add verified figures here, e.g. { label: "Projects completed", value: 120, suffix: "+" }
  stats: [] as { label: string; value: number; suffix?: string }[],
};

export const phoneHref = /^\+?[0-9]{7,15}$/.test(business.phone) ? `tel:${business.phone}` : undefined;
export function whatsappHref(message: string) {
  const number = business.whatsapp.replace(/^\+/, "");
  return /^[1-9][0-9]{7,14}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : undefined;
}

export const nav = [
  ["home", "Home"], ["about", "About Us"], ["services", "Services"],
  ["projects", "Our Projects"], ["maintenance", "Maintenance Plans"], ["contact", "Contact"],
] as const;

export const marquee = ["Landscape Design", "Garden Care", "Irrigation", "Terraces", "Outdoor Lighting", "Indoor Plants", "Dubai", "Abu Dhabi"];

export const pillars = [
  { title: "Design", image: "garden" },
  { title: "Build", image: "mediterranean" },
  { title: "Care", image: "care" },
];

export const services = [
  { title: "Luxury Villa Landscaping", image: "hero", description: "Bespoke gardens that extend your home." },
  { title: "Garden Design & Installation", image: "garden", description: "Considered layouts and expert planting." },
  { title: "Garden & Plant Maintenance", image: "care", description: "Regular care for a garden that thrives." },
  { title: "Automatic Irrigation Systems", image: "desert", description: "Efficient watering, zoned to your plants." },
  { title: "Balcony & Terrace Gardens", image: "terrace", description: "Layered greenery for compact spaces." },
  { title: "Commercial Landscaping", image: "commercial", description: "Welcoming landscapes for workplaces." },
  { title: "Outdoor Lighting & Hardscaping", image: "lighting", description: "Lit paths, refined stone, evenings outside." },
  { title: "Indoor Plant Care", image: "indoor", description: "Selection, placement and scheduled care." },
];

export const filters = ["All", "Residential", "Commercial", "Villa Gardens", "Terraces", "Maintenance"] as const;
export type Filter = (typeof filters)[number];
export type Project = {
  title: string; location?: string; categories: Filter[]; description: string;
  image: string; gallery: string[]; services: string[]; concept: boolean;
};

export const projects: Project[] = [
  { title: "The Palm Retreat", categories: ["Residential", "Villa Gardens"], description: "Sculptural greenery and generous outdoor living.", image: "hero", gallery: ["tropical", "lighting"], services: ["Luxury Villa Landscaping", "Outdoor Lighting & Hardscaping"], concept: true },
  { title: "Above the City", categories: ["Residential", "Terraces"], description: "A layered terrace made for slowing down.", image: "terrace", gallery: ["mediterranean", "indoor"], services: ["Balcony & Terrace Gardens", "Garden Design & Installation"], concept: true },
  { title: "The Green Courtyard", categories: ["Commercial", "Maintenance"], description: "Shade and softness for a workplace arrival.", image: "commercial", gallery: ["garden", "care"], services: ["Commercial Landscaping", "Garden & Plant Maintenance"], concept: true },
  { title: "Desert Calm", categories: ["Residential", "Villa Gardens"], description: "Drought-tolerant planting with lasting form.", image: "desert", gallery: ["arabian", "mediterranean"], services: ["Garden Design & Installation", "Automatic Irrigation Systems"], concept: true },
  { title: "Evening Lights", categories: ["Residential", "Villa Gardens"], description: "A garden designed to glow after sunset.", image: "lighting", gallery: ["villa", "tropical"], services: ["Outdoor Lighting & Hardscaping", "Luxury Villa Landscaping"], concept: true },
  { title: "Seasonal Care", categories: ["Residential", "Maintenance"], description: "Steady upkeep that keeps a garden at its best.", image: "care", gallery: ["japanese", "garden"], services: ["Garden & Plant Maintenance"], concept: true },
];

export const styles = [
  { name: "Modern Minimalist", image: "garden", description: "Clean lines and quiet, sculptural planting." },
  { name: "Tropical Paradise", image: "tropical", description: "Layered palms and shade, like a private resort." },
  { name: "Arabian Luxury", image: "arabian", description: "Shaded courtyards, warm stone and still water." },
  { name: "Mediterranean Garden", image: "mediterranean", description: "Sun-warmed stone and aromatic planting." },
  { name: "Japanese-Inspired Garden", image: "japanese", description: "Natural stone and calm, framed views." },
  { name: "Low-Maintenance Landscape", image: "desert", description: "Hardy planting that looks good with less upkeep." },
];

// Before/after pairs are AI-generated concept renders, not completed client projects.
export const transformations = [
  { name: "Villa garden", setting: "Villa garden", before: "villa-before", after: "villa-after" },
  { name: "Terrace garden", setting: "Terrace garden", before: "terrace-before", after: "terrace-after" },
] as const;

export const plans = [
  { name: "Routine Garden Care", text: "Scheduled pruning and plant checks.", image: "care" },
  { name: "Seasonal Garden Care", text: "Planting and watering, tuned to the season.", image: "japanese" },
  { name: "Commercial Plant Care", text: "Visit schedules for shared landscapes.", image: "commercial" },
];

export const questions = [
  { name: "Location", prompt: "Where is your property?", options: ["Dubai", "Abu Dhabi", "Other UAE Location"] },
  { name: "Property", prompt: "What type of property is it?", options: ["Villa", "Apartment", "Office", "Commercial Property", "Other"] },
  { name: "Service", prompt: "What can we help with?", options: ["Landscaping", "Garden Design", "Garden Maintenance", "Irrigation", "Plant Installation", "Other"] },
  { name: "Budget", prompt: "What budget are you considering?", options: ["Below AED 5,000", "AED 5,000 - 20,000", "AED 20,000 - 50,000", "Above AED 50,000", "Not Sure Yet"] },
  { name: "Timeline", prompt: "When would you like to start?", options: ["Immediately", "Within 1 Month", "Within 3 Months", "Just Exploring"] },
];
