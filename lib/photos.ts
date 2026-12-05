export type SitePhoto = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export const sitePhotos = {
  about: {
    src: "/images/interior.webp",
    alt: "An illustrative living room with limestone floors, walnut joinery and views into a leafy courtyard",
    title: "Courtyard living",
    caption: "Illustrative interior concept",
  },
  portfolio: {
    src: "/images/residences-courtyard.webp",
    alt: "An illustrative landscaped walk beside sandstone residences and planted balconies",
    title: "Residential courtyard",
    caption: "Architectural concept",
  },
  materials: {
    src: "/images/design-materials.webp",
    alt: "Warm ivory stone, olive fabric and brass samples laid out on walnut",
    title: "Material study",
    caption: "Illustrative material study",
  },
  contact: {
    src: "/images/contact-arrival.webp",
    alt: "An illustrative residential entry with a timber door, sandstone walls and planting",
    title: "Residential arrival",
    caption: "Architectural concept",
  },
  visit: {
    src: "/images/visit-living.webp",
    alt: "An illustrative entrance into a daylit living room with warm timber and linen furnishings",
    title: "Living room entrance",
    caption: "Illustrative interior concept",
  },
} satisfies Record<string, SitePhoto>;
