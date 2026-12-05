import type { Metadata } from "next";
import Link from "next/link";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { sitePhotos } from "@/lib/photos";
import { featuredResidence, findResidence } from "@/lib/residences";

export const metadata: Metadata = {
  title: "About",
  description: "Learn how Dhanyashree Homes designs apartments and independent floors for life in South Delhi.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="about-section" aria-labelledby="about-title">
        <div className="frame about-layout">
          <div className="about-copy" data-enter>
            <p className="eyebrow">About Dhanyashree Homes</p>
            <h1 id="about-title">Built around the way <em>you live.</em></h1>
            <p>
              We develop apartments and independent floors across South Delhi, with layouts that make room
              for the rhythms of daily life.
            </p>
            <p>
              From the rooftop gardens at Magnolia’s to the private terraces at The Aralias, each address
              offers a different way to enjoy space, light and time outdoors.
            </p>
            <Link className="text-link" href="/residences/">Explore our residences</Link>
          </div>
          <PhotoFrame photo={sitePhotos.about} className="about-image" motion="arrive" />
        </div>
      </section>

      <ContentSection id="our-story" title={<>Our story in <em>South Delhi</em></>}>
        <div className="editorial-prose wide-prose" data-reveal>
          <p>
            Dhanyashree Homes was founded in 2019 under founding chair Apoorva Singh. Our residential portfolio
            focuses on South Delhi, with projects in Chattarpur, Vasant Kunj and Shantikunj. Across those
            neighbourhoods, we offer two-, three- and four-bedroom apartments and independent floors.
          </p>
          <p>
            Our portfolio reflects different household needs. A compact floor can make space for a home office
            and a comfortable place to cook. A larger floor can give extended family more room to gather,
            with dedicated storage and service space. Apartments with shared outdoor areas give residents a
            place to spend time outside the home.
          </p>
          <p>
            A residence also begins beyond its front door. The route from parking, daily access to shops and
            green spaces, and the links to regular destinations all affect how it feels to live at an address.
            Our project guides bring the home and its surroundings together so you can compare both.
          </p>
        </div>
      </ContentSection>

      <ContentSection id="design-approach" title={<>What we look for <em>in a home</em></>} tone="cream">
        <div className="design-story">
          <PhotoFrame photo={sitePhotos.materials} className="materials-photo" motion="reveal" />
          <DetailGrid items={[
            { title: "Rooms that work together", description: "How a kitchen connects to dining space and how bedrooms sit away from the main living area can have a big effect on everyday use. Start with those connections when you look at an open plan or a larger independent floor." },
            { title: "Light and a connection to the outdoors", description: "Window position, balcony access and the orientation of living spaces affect when and how you use each room. At Magnolia’s and The Aralias, private and shared outdoor spaces offer two different ways to extend living beyond the interior." },
            { title: "Practical details you can see", description: "Storage, utility areas, kitchen fittings and the route through the building are worth looking at early. During a viewing, ask to see the features that make the home feel comfortable on an ordinary day." },
          ]} />
        </div>
      </ContentSection>

      <ContentSection
        id="our-work"
        title={<>Explore our approach <em>by project</em></>}
        intro="These three residences show how the portfolio responds to different needs and neighbourhoods."
      >
        <DetailGrid items={[
          { title: "Magnolia’s of Chattarpur", photo: featuredResidence.photos[0], description: "Open lounges, balconies and shared rooftop spaces support indoor and outdoor living. The breadth of configurations also lets buyers compare different bedroom counts without changing location.", action: { href: "/residences/magnolias-chattarpur/", label: "Explore Magnolia’s" } },
          { title: "Dhanyashree Quartz", photo: findResidence("dhanyashree-quartz")?.photos[1], description: "An open kitchen and living area work alongside integrated storage in this two-bedroom Vasant Kunj floor. Its plan is worth reviewing if you keep weekday routines close to the kitchen and dining area.", action: { href: "/residences/dhanyashree-quartz/", label: "Explore Quartz" } },
          { title: "The Aralias of Dhanyashree", photo: findResidence("aralias-of-dhanyashree")?.photos[0], description: "A four-bedroom Shantikunj floor pairs generous height and private outdoor areas with dedicated utility and staff spaces, supporting different household routines within a larger home.", action: { href: "/residences/aralias-of-dhanyashree/", label: "Explore The Aralias" } },
        ]} />
      </ContentSection>

      <ContentSection
        id="what-to-expect"
        title={<>What to expect <em>when you enquire</em></>}
        intro="We can help you move from a general search to a discussion about a specific unit and layout."
        tone="olive"
      >
        <DetailGrid items={[
          { title: "Compare available configurations", description: "Tell us your preferred neighbourhood, bedroom count and what you want to see in a plan. The team can discuss the layouts and explain which details vary by residence." },
          { title: "Review the project in person", description: "Ask to see the unit, the route from the entrance and any parking or shared amenities relevant to you. Note how the plan relates to light, furniture and everyday movement through the rooms." },
          { title: "Take away the details you need", description: "Ask for the floor plan and specifications for the homes you want to keep on your shortlist. Take time to compare the written information, the visit and your own requirements before deciding what to ask next." },
        ]} />
      </ContentSection>

      <FaqSection
        title="About Dhanyashree Homes"
        questions={[
          { question: "When was Dhanyashree Homes founded?", answer: "Dhanyashree Homes was established in 2019 under the leadership of founding chair Apoorva Singh." },
          { question: "What types of homes are in the residential portfolio?", answer: "The portfolio includes apartments at Magnolia’s, Emporia and Midtown, and independent floors at Quartz and The Aralias. The project pages list bedroom options, published areas and key features." },
          { question: "Where can I learn about individual project specifications?", answer: "Each residence page describes the published plans and building features. For a particular unit, ask the team to share the current floor plan and written specifications before your visit." },
          { question: "Can I compare neighbourhoods on one visit?", answer: "Tell the team which projects you are considering when you enquire. They can discuss viewing options and suggest how to organise the appointments around the addresses and your timing." },
        ]}
      />

      <PageAction
        title={<>Get to know a <em>Dhanyashree home</em></>}
        description="Compare the residences or arrange a visit to see how the rooms and building work in person."
        primary={{ href: "/residences/", label: "Explore residences" }}
        secondary={{ href: "/book-a-visit/", label: "Book a visit" }}
      />
    </main>
  );
}
