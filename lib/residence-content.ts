import type { Detail, Question } from "@/components/content-sections";

type ResidenceContent = {
  overviewTitle: string;
  overview: readonly string[];
  illustration?: { src: string; alt: string };
  layout: readonly Detail[];
  locationIntro: string;
  location: readonly Detail[];
  visit: readonly Detail[];
  questions: readonly Question[];
};

export const residenceContent: Record<string, ResidenceContent> = {
  "magnolias-chattarpur": {
    overviewTitle: "Living with room for the outdoors",
    overview: [
      "Magnolia’s is a 32-residence development in Chattarpur with two-, three- and four-bedroom apartments. Open-plan living areas extend towards generous balconies, while the landscaped rooftop garden and shared terrace give residents outdoor space beyond their own homes.",
      "Published home sizes span 1,000 to 2,500 sq ft. When looking at the plans, compare the position of the bedrooms, the route between kitchen and dining area, and how the balcony connects to the living room. These details can make two homes with similar floor areas feel very different.",
      "The project listing describes marble flooring, designer fixtures, installed smart-home controls, secure basement parking and concierge services. Ask the team to walk through the finishes and services for the particular apartment you are considering.",
    ],
    layout: [
      { title: "Choose a bedroom configuration", description: "The two-bedroom plans are a starting point for buyers who need a main bedroom and one flexible room. Compare the three- and four-bedroom plans if you want dedicated guest space, a separate work room or bedrooms for a larger household." },
      { title: "Balconies and shared outdoor space", description: "Check balcony dimensions, orientation and the room it opens from. On the same visit, ask to see the rooftop garden and terrace so you can understand the route from your floor and how residents use the shared space." },
      { title: "Finishes and controls", description: "Look at the flooring, fittings and window operation in person. Ask for a demonstration of the installed smart-home controls and check which devices, switches and lighting functions are included in the apartment you are viewing." },
    ],
    locationIntro: "Chattarpur puts the residence in southern New Delhi. Try the approach from a route you would use regularly and plan time to see the streets immediately around the building.",
    location: [
      { title: "Everyday travel", description: "The project identifies Chattarpur Metro Station as a nearby connection. Check the pedestrian or pickup route between the station and Magnolia’s at the time you would make the journey." },
      { title: "Shopping and services", description: "The project listing names DLF Promenade and Ambience Mall among the area’s shopping destinations. Review their routes alongside the groceries, schools, clinics or other services you rely on more often." },
      { title: "Arriving at the property", description: "Ask for the exact entrance and visitor-parking instructions with your appointment. If you plan to drive daily, include a look at the basement entry and the route between parking and the lift." },
    ],
    visit: [
      { title: "Compare the plans side by side", description: "Start with the layout you expect to use, then compare another configuration. Bring the dimensions of a dining table, sofa or desk if you want to see whether the living space will accommodate furniture you already own." },
      { title: "Look at light and usable balcony space", description: "Visit the actual floor and orientation under consideration when possible. Check how afternoon light enters the living room and how much clear floor space remains after allowing for the balcony doors." },
      { title: "Get the unit-specific details", description: "Before you leave, ask for the chosen unit’s floor plan, area definition, current price, parking allocation and the details of shared services. Keep that information together so you can compare it with another residence." },
    ],
    questions: [
      { question: "Which apartment layouts are listed at Magnolia’s?", answer: "The development lists two-, three- and four-bedroom apartments and an overall published area range of 1,000 to 2,500 sq ft. Ask for the plan and area of the specific unit you are considering." },
      { question: "How many residences are in the development?", answer: "The project listing describes 32 residences. The sales team can tell you which floor and configuration options are available to view." },
      { question: "What outdoor spaces are described for the project?", answer: "The development lists apartment balconies, landscaped rooftop gardens and a shared terrace. On your visit, check the dimensions of the balcony associated with your unit and ask about access to resident spaces." },
      { question: "Can I see the parking and smart-home controls during a visit?", answer: "Include both requests when arranging your appointment. Ask the team to confirm which systems can be demonstrated and whether you can walk the route between the basement and the residence." },
    ],
  },
  "dhanyashree-quartz": {
    overviewTitle: "A two-bedroom floor planned for daily life",
    overview: [
      "Dhanyashree Quartz is listed as a two-bedroom independent floor in Vasant Kunj, with an area of 1,200 sq ft. The living room and kitchen share an open arrangement, so the relationship between food preparation, dining and seating is central to the plan.",
      "The published features include a modular kitchen, integrated storage and dedicated service areas. The second bedroom can serve as a bedroom or work space depending on your needs and the room’s dimensions. Ask to see where foldaway storage, a workstation or a full-size bed would fit.",
      "Quartz also lists covered parking and round-the-clock security. Take a few minutes to walk the full arrival route on your visit, from the road and parking area to the floor, including the route you would use with groceries or deliveries.",
    ],
    illustration: {
      src: "/images/quartz-interior.webp",
      alt: "Illustrative compact living and dining room with an open kitchen and walnut cabinetry",
    },
    layout: [
      { title: "Open kitchen and dining", description: "Check the length of the worktop, the location of the hob and sink, and whether there is still a clear route through the room with dining chairs pulled out. Ask which modular cabinets and fittings come with the floor." },
      { title: "A flexible second room", description: "Check the distance from the bedroom door to the window and see where a bed, desk or wardrobe could go. If the room may serve two uses, bring measurements for the furniture you want it to hold." },
      { title: "Storage and services", description: "Look at the locations of storage and utility areas relative to the entrance and kitchen. Confirm the ventilation and clearances where you would place appliances, and ask to see the covered parking allocation." },
    ],
    locationIntro: "Quartz is in Vasant Kunj, South Delhi. The project highlights the area’s access to daily amenities, parks and shopping. Compare the routes that matter to your own routine.",
    location: [
      { title: "Vasant Kunj shopping", description: "DLF Promenade is named in the project’s location guide. Check the route to the mall and make a separate list of the smaller shops and services you would want within easy reach." },
      { title: "Green space", description: "The project points to neighbourhood parks and green zones. Walk the immediate streets if outdoor time matters to you and ask the sales team about the nearest entrances and evening access." },
      { title: "Transport connections", description: "Try the door-to-door trip between the property and a regular destination. If you use public transport, verify your preferred Metro or feeder connection and the final walking route yourself." },
    ],
    visit: [
      { title: "Test the kitchen routine", description: "Stand at the proposed cooking and prep areas to see how they relate to the dining table. Check airflow and how easy it would be for someone else to move through the space while you are preparing a meal." },
      { title: "Ask about the published area", description: "Request a dimensioned plan and ask how the listed 1,200 sq ft is measured. Use the room dimensions to check furniture clearances and compare the home with other independent floors you are considering." },
      { title: "Check the receiving and parking route", description: "Ask where visitors, deliveries and your own vehicle arrive. Take a look at the covered parking and the entrance to the floor so you can judge the everyday route with shopping or luggage." },
    ],
    questions: [
      { question: "What kind of residence is Dhanyashree Quartz?", answer: "Quartz is listed as a two-bedroom independent floor in Vasant Kunj with a published area of 1,200 sq ft. Ask the team for the plan and the area breakdown for the floor available to view." },
      { question: "What should I check in the modular kitchen?", answer: "Inspect the worktop, cabinet layout, ventilation and appliance points. Request a list of the kitchen fittings supplied with the floor so you can budget for any items you would add yourself." },
      { question: "Does Quartz list covered parking?", answer: "Yes. Covered parking and round-the-clock security are included in the published highlights. Confirm the parking space and its access route for the floor you are considering." },
      { question: "How can I compare Quartz with The Aralias?", answer: "Start with the two-bedroom Quartz plan and the four-bedroom Aralias plan. Compare room dimensions, parking and access alongside the different neighbourhoods of Vasant Kunj and Shantikunj." },
    ],
  },
  "aralias-of-dhanyashree": {
    overviewTitle: "Four bedrooms, with room to gather",
    overview: [
      "The Aralias of Dhanyashree is a large-format four-bedroom independent floor in Shantikunj. With a published area of 2,200 sq ft and above, the plan is suited to buyers comparing how larger rooms, guest accommodation and family routines can fit within a single floor.",
      "The project highlights high ceilings, premium joinery, private terrace and balcony spaces, and dedicated staff quarters and utility areas. The connection between the living room and outdoor space is important to see in person, especially if you plan to use the terrace for meals or family gatherings.",
      "Shantikunj is an established South Delhi location in the project’s portfolio. When comparing a larger home, consider the building entrance, routes from parking, and the practical separation between family rooms, service spaces and outdoor areas.",
    ],
    illustration: {
      src: "/images/aralias-interior.webp",
      alt: "Illustrative drawing room with tall doors opening to a planted terrace",
    },
    layout: [
      { title: "Four bedrooms and shared rooms", description: "Use the floor plan to identify which bedroom would work for guests, extended family or a dedicated study. Compare the room sizes and their routes to bathrooms and gathering spaces before deciding how to use each room." },
      { title: "Private terrace and balconies", description: "The project highlights private outdoor spaces. Confirm which areas are associated with the floor you are viewing, where the access doors sit, and how much space remains for seating, planters and clear circulation." },
      { title: "Dedicated utility areas", description: "Ask to see the service area and staff quarters and understand how they connect with the kitchen and entry. Check ventilation, storage and access as part of the same walk-through." },
    ],
    locationIntro: "The Aralias sits in Shantikunj. The project’s location guide highlights neighbourhood amenities, established green cover and access to wider South Delhi road connections.",
    location: [
      { title: "Immediate surroundings", description: "Walk the streets around the building to see how the address feels between the gate and the nearest local services. If privacy matters, take note of the view from pedestrian level and from the proposed terrace." },
      { title: "Schools and daily services", description: "The project points to schools and shopping in the wider area. Check the routes to the particular schools, shops and health services your household uses and note the travel times that affect your day." },
      { title: "Arriving with family or guests", description: "Ask about the way guests arrive, where they wait, and whether they can use a lift from the entrance or parking. These details matter if the home will regularly host several generations or visiting family." },
    ],
    visit: [
      { title: "Use the whole floor plan", description: "Walk the route from the entry to the family room, each bedroom and the terrace. Check where visitors can gather and where family members can have a quieter room during the same visit." },
      { title: "Review outdoor space in daylight", description: "If outdoor use matters, request a daylight viewing. Check sun exposure, drainage points, clear floor area and safety around the edge, and ask how the outdoor area is shown on the plan." },
      { title: "Separate household and service needs", description: "Bring a list of storage, utility and staff-space requirements. Ask which areas are part of the floor and how access and deliveries work before you settle on a layout." },
    ],
    questions: [
      { question: "How large are the four-bedroom floors?", answer: "The Aralias is listed with a published area of 2,200 sq ft and above. Request the dimensioned plan, area breakdown and terrace or balcony details for the particular floor you are offered." },
      { question: "Is there private outdoor space?", answer: "The project highlights private terrace and balcony spaces. Ask the team to identify the areas linked to the specific residence and show their access points on the floor plan." },
      { question: "Where can I find the utility and staff areas?", answer: "Dedicated staff quarters and utility areas are listed among the project highlights. Ask for those rooms to be marked on the plan and included in your walk-through." },
      { question: "What are the other Shantikunj options?", answer: "Dhanyashree Emporia lists three-bedroom apartments, and Dhanyashree Midtown lists two- and three-bedroom apartments. Compare both if you would prefer a smaller home or a different configuration in Shantikunj." },
    ],
  },
  "dhanyashree-emporia": {
    overviewTitle: "Three bedrooms with space for everyday routines",
    overview: [
      "Dhanyashree Emporia is a three-bedroom apartment development in Shantikunj with a published range of 1,200 to 1,600 sq ft. The plans emphasise bright, ventilated living and dining areas, contemporary kitchens and storage that supports daily family life.",
      "The project lists modern fittings, quality hardware and sanitary ware, and covered parking with round-the-clock security. If the kitchen is a priority, compare the available plans for working surfaces, dining access and the locations of service or appliance points.",
      "Because the portfolio gives a range of areas for the same bedroom count, look at the individual plans to learn where the extra space goes. Compare the seating area, bedroom dimensions and usable storage in each layout before narrowing the shortlist.",
    ],
    illustration: {
      src: "/images/emporia-interior.webp",
      alt: "Illustrative airy drawing and dining room with a walnut table and fitted storage",
    },
    layout: [
      { title: "Living and dining", description: "Compare where the windows sit and how the proposed dining area connects with the kitchen. Check the clear routes around your intended furniture arrangement and whether there is room for a quiet seat away from the main circulation." },
      { title: "Three practical bedrooms", description: "Decide which room would be used for children, guests, work or storage. Check each room’s wall lengths and window position to see if your intended bed, desk and wardrobe fit without losing access." },
      { title: "Kitchen and fitted storage", description: "The listing highlights contemporary kitchens and quality fixtures. Ask which fittings are included, where larger appliances would go, and whether your preferred floor plan provides the storage space you need." },
    ],
    locationIntro: "Emporia is in the Shantikunj residential area. The project’s location guide points to local markets, parks and connections with the wider South Delhi road network.",
    location: [
      { title: "Local markets and parks", description: "During a visit, try the walk from the property to the shops or green spaces you expect to use. The route, crossings and ease of carrying groceries matter as much as their position on a map." },
      { title: "Daily destinations", description: "The area guide mentions established schools and healthcare. Check the approach to your chosen destinations and plan a test run during the hours when you would usually travel." },
      { title: "Across Shantikunj", description: "The Aralias and Midtown are also listed in Shantikunj. You can use a single visit to compare how these addresses differ in bedroom count, floor area and the building features that matter to you." },
    ],
    visit: [
      { title: "Look for light and airflow", description: "View the unit in daylight if available. Notice which windows serve the living room and bedrooms, and ask where ventilation in the kitchen and bathrooms is provided." },
      { title: "Compare two three-bedroom plans", description: "Ask the team to show plans at different sizes in the published range. Look for differences in bedroom proportions, wardrobes and kitchen space to understand what changes with the area." },
      { title: "Inspect the fittings and entry", description: "Use the visit to see kitchen hardware, bathroom fittings and the entrance from parking. Request the written specification for the unit, including the finishes and fixtures that come with it." },
    ],
    questions: [
      { question: "What is the published area range for Emporia?", answer: "The project lists three-bedroom apartments from 1,200 to 1,600 sq ft. Confirm the exact area, measurement basis and floor plan for the specific unit you want to compare." },
      { question: "Are floor-plan orientation details available?", answer: "Ask the team for a plan showing the building orientation, windows and entrances. If Vastu or daylight is a priority, mention it so you can review those details with the plan in front of you." },
      { question: "Does the development list parking and security?", answer: "Covered parking and 24-hour security are included in the published project highlights. Confirm the parking arrangement and entry process during your appointment." },
      { question: "Can the team show the kitchen and bathroom specifications?", answer: "Request the unit’s specifications when you book. The listing describes modern kitchen fittings, sanitary ware and hardware, and the team can walk through the details for the home you are considering." },
    ],
  },
  "dhanyashree-midtown": {
    overviewTitle: "Efficient layouts for life in Shantikunj",
    overview: [
      "Dhanyashree Midtown is a Shantikunj development with two- and three-bedroom apartments. The published area range of 650 to 1,250 sq ft gives buyers different ways to prioritise bedrooms, storage and living space within the same neighbourhood.",
      "The building highlights include a community lounge, children’s play area, secure basement parking and CCTV. Lifts, well-lit corridors and LED lighting are also listed. You can review the route to these areas when comparing a home at Midtown with another apartment.",
      "For a smaller plan, look closely at where larger furniture goes, how the front door opens into the home, and whether a work setup fits alongside everyday seating. For a larger plan, check how the extra bedroom affects shared living space and storage.",
    ],
    illustration: {
      src: "/images/midtown-interior.webp",
      alt: "Illustrative compact apartment with a quiet work nook and olive upholstery",
    },
    layout: [
      { title: "Two or three bedrooms", description: "Start with the rooms you know you will use regularly. Compare the size and position of the second and third bedrooms with the shape of the living room so you can weigh an additional room against the space you share every day." },
      { title: "Shared amenities", description: "The project lists a community lounge and a children’s play area. Ask where those spaces are located, what they contain, and how residents reach them from the entrance and their floor." },
      { title: "Arrival and circulation", description: "Review the basement-parking approach, lifts and corridor layout. On a compact floor plan, also see whether there is enough space at the entrance for practical storage without narrowing the doorway." },
    ],
    locationIntro: "Midtown is in Shantikunj, South Delhi. The project lists Metro connections within reach and established local services. Take time to test the specific routes that would shape your routine.",
    location: [
      { title: "Commute and last-mile travel", description: "Check the nearest connection you would actually take and factor in the walk or pickup from the gate. A route trial at your usual travel time gives you a clearer comparison with another address." },
      { title: "Everyday errands", description: "Walk the immediate neighbourhood to find the groceries, parks or services you would use most often. Notice the approach after dark if you expect to return home late." },
      { title: "Other Shantikunj residences", description: "Compare Midtown with the three-bedroom Emporia apartments or the larger four-bedroom Aralias floors. Looking at room dimensions together helps show how each project uses its published area." },
    ],
    visit: [
      { title: "Bring a few furniture dimensions", description: "Measure items such as your bed, sofa and desk before looking at a compact layout. Use the plan to check their locations and the space you will need to open doors, pull out chairs and use wardrobes." },
      { title: "Review the shared spaces", description: "Ask about the community lounge and play area when you enquire. If they can be viewed, follow the route from the entrance and lift to see how convenient those spaces would be in your normal routine." },
      { title: "Get the latest viewing information", description: "Ask the sales team to confirm which layouts can be viewed, what details are available for each and the next steps for your chosen configuration. Request a copy of the plan for your shortlist." },
    ],
    questions: [
      { question: "Which layouts are listed at Midtown?", answer: "Midtown lists two- and three-bedroom apartments from 650 to 1,250 sq ft. Ask which plans are available to view and which area is associated with your preferred configuration." },
      { question: "Which shared facilities does Midtown describe?", answer: "The project describes a community lounge, a children’s play area, lifts and secure basement parking with CCTV. Ask about the current viewing arrangements for these areas." },
      { question: "How do I compare the compact plans?", answer: "Use the dimensioned plans to compare furniture positions, storage, bedroom access and clear routes through the living area. Bring measurements for the items you already own." },
      { question: "Can I register interest in a particular layout?", answer: "Yes. Open the booking page from Midtown and add your preferred bedroom count and any timing questions to the message. The team can respond with current availability and viewing options." },
    ],
  },
};
