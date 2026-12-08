import type { Detail, Question } from "@/components/content-sections";
import { dhanyashreeAnantam, sunriseManor } from "./residences";

type ResidenceContent = {
  overviewTitle: string;
  overview: readonly string[];
  floorPlanIntro?: string;
  layout: readonly Detail[];
  locationIntro: string;
  location: readonly Detail[];
  visit?: readonly Detail[];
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
  [dhanyashreeAnantam.slug]: {
    overviewTitle: "Three- and four-bedroom homes in Shantikunj",
    floorPlanIntro: "Explore the supplied Tower 1 layout renderings. Call the team about the 4 BHK drawing.",
    overview: [
      "Dhanyashree Anantam is under construction in Shantikunj, South Delhi. The listed configurations are 3 BHK at 150 sq yd and 4 BHK at 230 sq yd.",
      "The gallery shows the proposed building from the corner, front and east side. The layout section includes furnished cutaways for three numbered Tower 1 units so you can see how the rooms relate to each other.",
      "Call the Dhanyashree Homes team for current pricing and details for a particular layout.",
    ],
    layout: [
      { title: "3 BHK · 150 sq yd", description: "Review the Tower 1 cutaways to see the three-bedroom layouts, including how the living areas, kitchens and balconies are arranged." },
      { title: "4 BHK · 230 sq yd", description: "Ask the sales team for the 4 BHK drawing and pricing for the layout you’re considering." },
    ],
    locationIntro: "Dhanyashree Anantam is in Shantikunj, South Delhi. Call the team for directions and the latest project information.",
    location: [
      { title: "See the design from each side", description: "The corner and front renderings show the proposed entrances, while the east elevation gives a wider view of the balcony arrangement." },
      { title: "Get project details by phone", description: "Tell us whether you’re considering the 3 BHK or 4 BHK layout. The team can discuss pricing, the drawings and construction progress." },
    ],
    questions: [
      { question: "What sizes are listed?", answer: "The 3 BHK configuration is listed at 150 sq yd and the 4 BHK at 230 sq yd." },
      { question: "What is the price?", answer: "Pricing is available by phone. Call the sales team and mention the configuration you’re interested in." },
      { question: "What is the construction status?", answer: "Dhanyashree Anantam is under construction. The images show the proposed design and furnished layouts." },
    ],
  },
  "ryhan-square": {
    overviewTitle: "Completed 3 BHK floors in Vasant Kunj",
    overview: [
      "Ryhan Square is a development of completed three-bedroom independent floors. The published project details describe a double-height reception lobby, large glazed openings, locally sourced materials and acoustic insulation.",
      "The listed features include private lift access and stilt parking. The gallery shows the building exterior, furnished bedrooms, a fitted kitchen, the pool, a fitness room and a children’s play area.",
    ],
    layout: [
      { title: "Apartment layouts", description: "The Tower C drawing shows bedrooms, drawing rooms, kitchens and balconies. The layouts vary around the shared passage and its lift and stair access." },
      { title: "Materials and windows", description: "The project details list glazing by Schüco and locally sourced finishes. The bedroom images show timber-framed windows or balcony doors and pale tiled floors." },
    ],
    locationIntro: "Ryhan Square is in Vasant Kunj, South Delhi. The project details describe views towards the area’s tree cover and list Metro connectivity.",
    location: [
      { title: "Building approach", description: "The Tower C drawing marks the north-facing entrance from a 20-foot-wide road. The floor plan also labels the access lane and the open area beside the building." },
      { title: "Inside the development", description: "The published gallery shows communal areas for swimming, exercise and children’s play alongside images of the flats." },
    ],
    questions: [
      { question: "What is the status of Ryhan Square?", answer: "Ryhan Square is a completed project and is marked sold out in the Dhanyashree Homes portfolio." },
      { question: "What type of homes were built?", answer: "Ryhan Square consists of 3 BHK independent floors. The Tower C drawing shows eight numbered flats." },
      { question: "Where can I see the original floor plan?", answer: "Open the floor-plan section to zoom in on the room dimensions and orientations or download the original plan image." },
    ],
  },
};
