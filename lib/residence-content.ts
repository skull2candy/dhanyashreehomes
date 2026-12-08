import type { Detail, Question } from "@/components/content-sections";
import { sunriseManor } from "./residences";

type ResidenceContent = {
  overviewTitle: string;
  overview: readonly string[];
  layout: readonly Detail[];
  locationIntro: string;
  location: readonly Detail[];
  visit: readonly Detail[];
  questions: readonly Question[];
};

export const residenceContent: Record<string, ResidenceContent> = {
  [sunriseManor.slug]: {
    overviewTitle: "A newly built 2 BHK in Kishangarh",
    overview: [
      "Sunrise Manor is a newly constructed residential building in Kishangarh, Vasant Kunj. The ready-to-move-in listing is for 2 BHK apartments measuring 750–800 sq ft, on a plot of approximately 700 sq yd.",
      "The property is listed at ₹60 lakh. Lift access and car parking are available. The listing identifies it as a registry property. Ask the sales team for the paperwork and price breakdown for the flat you plan to view.",
    ],
    layout: [
      { title: "Kitchen and living areas", description: "The property photos show fitted beige kitchen cabinetry, a dark worktop and pale tiled floors. Compare the kitchen and drawing room positions on the plan for the flat you’re viewing." },
      { title: "Bedrooms and balconies", description: "Use the bedroom dimensions and balcony labels on the plan to see how each numbered flat is arranged. During your visit, check which rooms open onto the balcony." },
    ],
    locationIntro: "Sunrise Manor is in Kishangarh, Vasant Kunj, South Delhi. Ask the team for the building entrance and meeting point when you book your visit.",
    location: [
      { title: "Getting to the building", description: "Allow time to see the lane and the approach to the entrance. If you’re driving, ask where to park when you arrive." },
      { title: "Check your everyday routes", description: "Use the visit to try your usual route to work, school or nearby services. Walk the final stretch to get a feel for the approach on foot." },
    ],
    visit: [
      { title: "Match the flat to the plan", description: "Ask which flat and floor you’ll see. Use its number to check the room sizes, window positions and balcony access on the supplied plan." },
      { title: "Walk from parking to the apartment", description: "Ask the team to show you the car parking arrangement, the building entrance and the lift route to the flat." },
      { title: "Review the price and paperwork", description: "Ask for the exact area, the price breakdown and the registry documents for the specific flat you’re considering." },
    ],
    questions: [
      { question: "What is the listed price?", answer: "Sunrise Manor is listed at ₹60 lakh. Ask the sales team what is included for the flat you are considering." },
      { question: "What is the flat size?", answer: "The listed 2 BHK flat size is 750–800 sq ft. The building plot is approximately 700 sq yd. Ask for the exact area and measurement basis for the flat you plan to view." },
      { question: "Is there a lift and car parking?", answer: "Yes. Lift access and car parking are available. The team can show how parking and lift access work during your visit." },
      { question: "Is Sunrise Manor ready to move in?", answer: "Yes. Sunrise Manor is a new construction listed as ready to move in. Ask the team which flat is available to view." },
    ],
  },
};
