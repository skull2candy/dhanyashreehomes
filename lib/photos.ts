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
  materials: {
    src: "/images/design-materials.webp",
    alt: "Warm ivory stone, olive fabric and brass samples laid out on walnut",
    title: "Material study",
    caption: "Illustrative material study",
  },
} satisfies Record<string, SitePhoto>;
