import type { SitePhoto } from "./photos";

export type Residence = {
  slug: string;
  name: string;
  neighbourhood: string;
  type: "Apartment" | "Independent floor";
  configuration: string;
  area: string;
  description: string;
  highlights: readonly string[];
  photos: readonly [SitePhoto, ...SitePhoto[]];
};

export const residences: readonly Residence[] = [
  {
    slug: "magnolias-chattarpur",
    name: "Magnolia’s of Chattarpur",
    neighbourhood: "Chattarpur, New Delhi",
    type: "Apartment",
    configuration: "2, 3 & 4 BHK",
    area: "1,000–2,500 sq ft",
    description:
      "Open-plan living, generous balconies and landscaped rooftop gardens make room for everyday life at this signature Chattarpur address.",
    highlights: [
      "Open-plan living areas and generous balconies",
      "Landscaped rooftop gardens and a shared terrace",
      "Secure basement parking and concierge services",
      "Marble flooring and installed smart-home controls",
    ],
    photos: [
      {
        src: "/images/magnolias.webp",
        alt: "Architectural rendering of the Magnolia’s of Chattarpur facade and balconies",
        title: "Building exterior",
        caption: "Project rendering",
      },
      {
        src: "/images/magnolias-rooftop.webp",
        alt: "An illustrative landscaped rooftop with cream stone planters, greenery and seating",
        title: "Rooftop gardens",
        caption: "Illustrative rooftop concept",
      },
    ],
  },
  {
    slug: "dhanyashree-quartz",
    name: "Dhanyashree Quartz",
    neighbourhood: "Vasant Kunj, South Delhi",
    type: "Independent floor",
    configuration: "2 BHK",
    area: "1,200 sq ft",
    description:
      "A Vasant Kunj address with an open living area, a modular kitchen and storage planned for everyday use.",
    highlights: [
      "Open kitchen and living area",
      "Modular kitchen and integrated storage",
      "Covered parking and 24-hour security",
      "Access to local parks, shops and transport",
    ],
    photos: [
      {
        src: "/images/quartz-interior.webp",
        alt: "An illustrative compact living and dining room with an open kitchen and walnut cabinetry",
        title: "Open-plan living",
        caption: "Illustrative interior concept",
      },
      {
        src: "/images/quartz-kitchen.webp",
        alt: "An illustrative modular kitchen with walnut storage and sunlit stone worktops",
        title: "Modular kitchen",
        caption: "Illustrative kitchen concept",
      },
    ],
  },
  {
    slug: "aralias-of-dhanyashree",
    name: "The Aralias of Dhanyashree",
    neighbourhood: "Shantikunj, South Delhi",
    type: "Independent floor",
    configuration: "4 BHK",
    area: "2,200+ sq ft",
    description:
      "Large-format family homes in Shantikunj, with high ceilings, private outdoor space and dedicated utility areas.",
    highlights: [
      "Four-bedroom layouts with high ceilings",
      "Private terrace and balcony spaces",
      "Dedicated staff quarters and utility areas",
      "Established residential neighbourhood with green cover",
    ],
    photos: [
      {
        src: "/images/aralias-interior.webp",
        alt: "An illustrative drawing room with tall doors opening to a planted terrace",
        title: "Drawing room",
        caption: "Illustrative interior concept",
      },
      {
        src: "/images/aralias-terrace.webp",
        alt: "An illustrative private terrace with stone paving, cream seating and leafy planting",
        title: "Private terrace",
        caption: "Illustrative terrace concept",
      },
    ],
  },
  {
    slug: "dhanyashree-emporia",
    name: "Dhanyashree Emporia",
    neighbourhood: "Shantikunj, South Delhi",
    type: "Apartment",
    configuration: "3 BHK",
    area: "1,200–1,600 sq ft",
    description:
      "Three-bedroom Shantikunj residences with airy living spaces, contemporary kitchens and a practical layout for family life.",
    highlights: [
      "Light-filled living and dining spaces",
      "Contemporary kitchens and fitted storage",
      "Covered parking and 24-hour security",
      "Local markets and parks nearby",
    ],
    photos: [
      {
        src: "/images/emporia-interior.webp",
        alt: "An illustrative airy drawing and dining room with a walnut table and fitted storage",
        title: "Living and dining",
        caption: "Illustrative interior concept",
      },
      {
        src: "/images/emporia-bedroom.webp",
        alt: "An illustrative daylit bedroom with warm linen and a fitted walnut wardrobe",
        title: "Bedroom and storage",
        caption: "Illustrative bedroom concept",
      },
    ],
  },
  {
    slug: "dhanyashree-midtown",
    name: "Dhanyashree Midtown",
    neighbourhood: "Shantikunj, South Delhi",
    type: "Apartment",
    configuration: "2 & 3 BHK",
    area: "650–1,250 sq ft",
    description:
      "Efficient two- and three-bedroom plans in Shantikunj, with shared spaces for residents and secure basement parking.",
    highlights: [
      "Community lounge and children’s play area",
      "Secure basement parking and CCTV",
      "Lifts and well-lit common areas",
      "LED lighting and low-maintenance exterior finishes",
    ],
    photos: [
      {
        src: "/images/midtown-interior.webp",
        alt: "An illustrative compact apartment with a quiet work nook and olive upholstery",
        title: "Compact living",
        caption: "Illustrative interior concept",
      },
      {
        src: "/images/midtown-lounge.webp",
        alt: "An illustrative community lounge with olive chairs and a shared timber table",
        title: "Community lounge",
        caption: "Illustrative shared-space concept",
      },
    ],
  },
];

export const featuredResidence = residences[0];

export function residencePath(slug: string) {
  return "/residences/" + slug + "/";
}

export function residenceBookingPath(slug: string) {
  return "/book-a-visit/?residence=" + encodeURIComponent(slug);
}

export function findResidence(slug: string) {
  return residences.find((residence) => residence.slug === slug);
}
