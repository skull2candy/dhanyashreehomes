import type { Metadata } from "next";
import Link from "next/link";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { sitePhotos } from "@/lib/photos";
import { residencePath, residencePlanPath, sunriseManor, sunrisePhotos } from "@/lib/residences";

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
              Our current listing is Sunrise Manor, a newly built 2 BHK property in Kishangarh, Vasant Kunj.
            </p>
            <Link className="text-link" href="/residences/">Explore our residences</Link>
          </div>
          <PhotoFrame photo={sitePhotos.about} className="about-image" motion="arrive" />
        </div>
      </section>

      <ContentSection id="our-story" title={<>Our story in <em>South Delhi</em></>}>
        <div className="editorial-prose wide-prose" data-reveal>
          <p>
            Dhanyashree Homes was founded in 2019 under founding chair Apoorva Singh. Our work focuses on
            residential property in South Delhi.
          </p>
          <p>
            We consider how residents will use the spaces every day, from the connection between
            the kitchen and drawing room to the way bedrooms receive daylight.
          </p>
          <p>
            A residence also begins beyond its front door. The route from parking, daily access to shops and
            green spaces, and the links to regular destinations all affect how it feels to live at an address.
            We encourage buyers to walk the route to the apartment during their viewing.
          </p>
        </div>
      </ContentSection>

      <ContentSection id="design-approach" title={<>What we look for <em>in a home</em></>} tone="cream">
        <div className="design-story">
          <PhotoFrame photo={sitePhotos.materials} className="materials-photo" motion="reveal" />
          <DetailGrid items={[
            { title: "Rooms that work together", description: "How a kitchen connects to dining space and how bedrooms sit away from the main living area can have a big effect on everyday use. Start with those connections when you look at an open plan or a larger independent floor." },
            { title: "Light and a connection to the outdoors", description: "Window position, balcony access and the orientation of living spaces affect when and how you use each room. A viewing lets you see how daylight reaches the rooms you’ll use most." },
            { title: "Practical details you can see", description: "Storage, utility areas, kitchen fittings and the route through the building are worth looking at early. During a viewing, ask to see the features that make the home feel comfortable on an ordinary day." },
          ]} />
        </div>
      </ContentSection>

      <ContentSection
        id="our-work"
        title={<>Our current listing, <em>Sunrise Manor</em></>}
        intro="See the new construction in Kishangarh, then use the floor plan to orient yourself before a visit."
      >
        <DetailGrid items={[
          { title: sunriseManor.name, photo: sunrisePhotos.building, description: sunriseManor.description, action: { href: residencePath(sunriseManor.slug), label: "Explore Sunrise Manor" } },
          { title: "Check the floor plan", photo: sunrisePhotos.kitchen, description: "Use the supplied drawing to find flat entrances, room sizes and the shared lift and stairs.", action: { href: residencePlanPath(sunriseManor.slug), label: "View the floor plan" } },
        ]} />
      </ContentSection>

      <ContentSection
        id="what-to-expect"
        title={<>What to expect <em>when you enquire</em></>}
        intro="We can help you move from a general search to a discussion about a specific unit and layout."
        tone="olive"
      >
        <DetailGrid items={[
          { title: "Discuss the available flats", description: "Tell us what you want to see in a plan. The team can explain which Sunrise Manor flats are available and how their layouts differ." },
          { title: "Review the project in person", description: "Ask to see the unit, the route from the entrance and any parking or shared amenities relevant to you. Note how the plan relates to light, furniture and everyday movement through the rooms." },
          { title: "Take away the details you need", description: "Ask for the floor plan and specifications for the homes you want to keep on your shortlist. Take time to compare the written information, the visit and your own requirements before deciding what to ask next." },
        ]} />
      </ContentSection>

      <FaqSection
        title="About Dhanyashree Homes"
        questions={[
          { question: "When was Dhanyashree Homes founded?", answer: "Dhanyashree Homes was established in 2019 under the leadership of founding chair Apoorva Singh." },
          { question: "What is the current listing?", answer: "Sunrise Manor lists newly constructed 2 BHK apartments in Kishangarh, Vasant Kunj, South Delhi." },
          { question: "Where can I see the property specifications?", answer: "The Sunrise Manor page shows the price, flat size, plot size, photos and supplied floor plan. Ask the team for written specifications for the flat you’d like to view." },
          { question: "How do I visit the property?", answer: "Send your preferred day and time using the booking page. The team can confirm the flat and where to meet in Kishangarh." },
        ]}
      />

      <PageAction
        title={<>Get to know a <em>Dhanyashree home</em></>}
        description="Explore Sunrise Manor or arrange a viewing to see how the flat and building work in person."
        primary={{ href: "/residences/", label: "Explore residences" }}
        secondary={{ href: "/book-a-visit/", label: "Book a visit" }}
      />
    </main>
  );
}
