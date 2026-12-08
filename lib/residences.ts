import type { SitePhoto } from "./photos";

export type FloorPlan = {
  preview: string;
  pdf: string;
  width: number;
  height: number;
  alt: string;
};

export type Residence = {
  slug: string;
  name: string;
  neighbourhood: string;
  type: "Apartment" | "Independent floor";
  configuration: string;
  area: string;
  plotArea: string;
  price: string;
  status: string;
  description: string;
  highlights: readonly string[];
  photos: readonly [SitePhoto, ...SitePhoto[]];
  floorPlan?: FloorPlan;
};

function sunrisePhoto(file: string, title: string, alt: string): SitePhoto {
  return {
    src: "/images/sunrise-manor/" + file + ".webp",
    title,
    alt,
    caption: "Retouched property photo",
  };
}

export const sunrisePhotos = {
  building: sunrisePhoto("building", "Building from the lane", "Sunrise Manor’s cream and reddish-brown exterior, with black balcony railings along a narrow lane"),
  facade: sunrisePhoto("facade-detail", "Balcony façade", "Close view of the building’s angled cream balconies and black railings"),
  balcony: sunrisePhoto("balcony-door", "Balcony outlook", "Timber-framed windows and a door opening onto a balcony with black railings"),
  kitchen: sunrisePhoto("kitchen", "Kitchen", "Beige kitchen cabinetry with a dark worktop and a tiled backsplash"),
  room: sunrisePhoto("interior-room", "Interior room", "Unfurnished room with white walls, pale tiled floors and recessed ceiling lights"),
  windowRoom: sunrisePhoto("window-room", "Window-side room", "Unfurnished room with a dark timber-framed window and pale tiled floor"),
  hallway: sunrisePhoto("hallway", "Hallway", "Pale tiled hallway leading from the kitchen towards the interior rooms"),
  darkBathroom: sunrisePhoto("bathroom-dark", "Dark-tiled bathroom", "Bathroom doorway framing a dark tiled wall and existing plumbing fittings"),
  lightBathroom: sunrisePhoto("bathroom-light", "Light-tiled bathroom", "Light marble-patterned bathroom tiles around a dark window and existing plumbing"),
};

export const sunriseManor = {
  slug: "sunrise-manor",
  name: "Sunrise Manor",
  neighbourhood: "Kishangarh, Vasant Kunj, South Delhi",
  type: "Apartment",
  configuration: "2 BHK",
  area: "750–800 sq ft",
  plotArea: "Approx. 700 sq yd",
  price: "₹60 lakh",
  status: "Ready to move in",
  description: "Newly constructed 2 BHK apartments in Kishangarh, Vasant Kunj, with lift access and car parking available.",
  highlights: ["New construction", "Lift access available", "Car parking available", "Registry property"],
  photos: [
    sunrisePhotos.building,
    sunrisePhotos.kitchen,
    sunrisePhotos.balcony,
    sunrisePhotos.room,
    sunrisePhotos.windowRoom,
    sunrisePhotos.hallway,
    sunrisePhotos.darkBathroom,
    sunrisePhotos.lightBathroom,
    sunrisePhotos.facade,
  ],
  floorPlan: {
    preview: "/images/sunrise-manor/floor-plan.webp",
    pdf: "/plans/sunrise-manor-floor-plan.pdf",
    width: 1685,
    height: 1900,
    alt: "Full-floor plan with eight numbered flats arranged around a shared passage, stairs and a lift",
  },
} satisfies Residence;

export const residences: readonly Residence[] = [sunriseManor];

export function residencePath(slug: string) {
  return "/residences/" + slug + "/";
}

export function residencePlanPath(slug: string) {
  return residencePath(slug) + "#floor-plan";
}

export function residenceBookingPath(slug: string) {
  return "/book-a-visit/?residence=" + encodeURIComponent(slug);
}

export function findResidence(slug: string) {
  return residences.find((residence) => residence.slug === slug);
}
