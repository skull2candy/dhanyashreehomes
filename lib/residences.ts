import type { SitePhoto } from "./photos";

export type FloorPlan = {
  preview: string;
  download: { href: string; label: string };
  width: number;
  height: number;
  alt: string;
  caption: string;
  heading: string;
  notes: readonly string[];
};

export type Residence = {
  slug: string;
  name: string;
  neighbourhood: string;
  type: "Apartment" | "Independent floor";
  configuration: string;
  area?: string;
  plotArea?: string;
  price?: string;
  status: "Ready to move in" | "Sold out";
  handover?: string;
  tenure?: string;
  developer?: { name: string; url: string };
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
    download: { href: "/plans/sunrise-manor-floor-plan.pdf", label: "Download original PDF" },
    width: 1685,
    height: 1900,
    alt: "Full-floor plan with eight numbered flats arranged around a shared passage, stairs and a lift",
    caption: "Supplied full-floor plan",
    heading: "Find your flat on the plan",
    notes: [
      "The drawing numbers the flats and shows how the shared passage connects to the lift and stairs.",
      "Ask the sales team for the flat number before your visit. Use it to check room dimensions, kitchen placement and balcony access on the drawing.",
    ],
  },
} satisfies Residence;

function ryhanPhoto(file: string, title: string, alt: string): SitePhoto {
  return {
    src: "/images/ryhan-square/" + file + ".webp",
    title,
    alt,
    caption: "UVSP Buildcon project imagery",
  };
}

const ryhanSquare = {
  slug: "ryhan-square",
  name: "Ryhan Square",
  neighbourhood: "Vasant Kunj, South Delhi",
  type: "Independent floor",
  configuration: "3 BHK",
  status: "Sold out",
  handover: "Ready to move in",
  tenure: "Freehold and registry-ready, per UVSP Buildcon",
  developer: { name: "UVSP Buildcon", url: "https://uvspbuildcon.com/property/ryhan-square" },
  description: "Completed 3 BHK independent floors by UVSP Buildcon in Vasant Kunj, South Delhi.",
  highlights: [
    "Stilt parking",
    "Private lift access",
    "Gated community with round-the-clock security",
    "Partial power backup",
    "Swimming pool",
    "Fitness area",
    "Children’s play area",
    "Shared social space",
    "Fitted interiors",
    "Metro connectivity",
  ],
  photos: [
    ryhanPhoto("exterior", "Building exterior", "Grey Ryhan Square façade with stacked balconies and metal railings"),
    ryhanPhoto("pool-lit", "Illuminated pool", "Blue-tiled swimming pool lit around its edges beneath a tall atrium"),
    ryhanPhoto("bedroom-teal", "Bedroom with balcony doors", "Teal upholstered bed next to timber-framed glazed balcony doors"),
    ryhanPhoto("bedroom-blue", "Blue bedroom", "Blue upholstered bed and a dark timber wardrobe in a furnished bedroom"),
    ryhanPhoto("kitchen", "Fitted kitchen", "Two-tone kitchen cabinets, dark worktop and refrigerator"),
    ryhanPhoto("playroom-window", "Window-side play area", "Children’s playroom with colourful floor mats, large windows and low play equipment"),
    ryhanPhoto("playroom-activity", "Playroom activities", "Hoops and play equipment on patterned floor mats beneath a timber ceiling"),
    ryhanPhoto("pool-overlook", "Pool from above", "Overhead view of the blue mosaic pool and its stepped shallow area"),
    ryhanPhoto("gym", "Fitness area", "Fitness room with weight racks, benches and exercise machines"),
    ryhanPhoto("bedroom-burgundy", "Burgundy bedroom", "Burgundy upholstered bed next to a wardrobe and an open bathroom doorway"),
    ryhanPhoto("pool-daylight", "Pool in daylight", "Daylight falling into the atrium over the blue swimming pool"),
    ryhanPhoto("pool-evening", "Pool in low light", "Mosaic swimming pool with the surrounding galleries in shadow"),
  ],
  floorPlan: {
    preview: "/images/ryhan-square/floor-plan.webp",
    download: { href: "/images/ryhan-square/floor-plan.webp", label: "Download original plan image" },
    width: 2405,
    height: 2382,
    alt: "Ryhan Square Tower C plan with eight numbered flats, a shared corridor, stairs and two lift positions",
    caption: "Original Tower C floor plan from UVSP Buildcon",
    heading: "Explore the Tower C layout",
    notes: [
      "The drawing shows eight numbered flats around a shared passage, with two lifts and a stairwell.",
      "Zoom in to read the marked room dimensions, balcony layouts and flat orientations.",
    ],
  },
} satisfies Residence;

export const residences: readonly Residence[] = [sunriseManor, ryhanSquare];
export const availableResidences = residences.filter(({ status }) => status !== "Sold out");
export const soldResidences = residences.filter(({ status }) => status === "Sold out");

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
