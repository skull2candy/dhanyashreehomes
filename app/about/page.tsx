import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { sitePhotos } from "@/lib/photos";
import { dhanyashreeAnantam, residencePath, residencePlanPath, sunriseManor, sunrisePhotos } from "@/lib/residences";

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
              Explore Sunrise Manor in Kishangarh and see the design for Dhanyashree Anantam in Shantikunj.
            </p>
            <div className="home-actions">
              <Link className="button button-cream" href="/residences/">
                Explore our residences <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/book-a-visit/">Book a visit</Link>
            </div>
          </div>
          <PhotoFrame photo={sitePhotos.about} className="about-image" motion="arrive" />
        </div>
      </section>

      <ContentSection id="our-story" title={<>Our story in <em>South Delhi</em></>}>
        <div className="story-grid">
          <aside className="story-aside" data-reveal>
            <p className="story-aside-quote">
              Practical layouts, natural daylight, and <em>straightforward routes</em> from street to front door.
            </p>
            <p className="story-aside-meta">Established 2019 · Founding chair Apoorva Singh</p>
          </aside>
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
        </div>
        <dl className="about-facts" data-reveal>
          <div>
            <dt>Founded</dt>
            <dd>2019</dd>
          </div>
          <div>
            <dt>Founding Chair</dt>
            <dd>Apoorva Singh</dd>
          </div>
          <div>
            <dt>Focus Region</dt>
            <dd>South Delhi</dd>
          </div>
          <div>
            <dt>Home Types</dt>
            <dd>2, 3 &amp; 4 BHK</dd>
          </div>
        </dl>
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
        title={<>Our projects <em>in South Delhi</em></>}
        intro="Compare a ready-to-move-in home in Kishangarh with the new project under construction in Shantikunj."
      >
        <DetailGrid items={[
          { title: sunriseManor.name, photo: sunrisePhotos.building, description: sunriseManor.description, action: { href: residencePath(sunriseManor.slug), label: "Explore Sunrise Manor" } },
          { title: dhanyashreeAnantam.name, photo: dhanyashreeAnantam.photos[0], description: dhanyashreeAnantam.description, action: { href: residencePath(dhanyashreeAnantam.slug), label: "Explore Dhanyashree Anantam" } },
          { title: "Check the Sunrise Manor floor plan", photo: sunrisePhotos.kitchen, description: "Use the supplied drawing to find flat entrances, room sizes and the shared lift and stairs.", action: { href: residencePlanPath(sunriseManor.slug), label: "View the floor plan" } },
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
          { question: "What are the current projects?", answer: "Sunrise Manor offers a ready-to-move-in 2 BHK in Kishangarh. Dhanyashree Anantam is under construction in Shantikunj, with 3 BHK and 4 BHK layouts." },
          { question: "Where can I see the property specifications?", answer: "The project pages show the listed sizes, gallery and supplied drawings. Ask the team for unit-specific information or to discuss current pricing." },
          { question: "How do I visit the property?", answer: "Send your preferred day and time using the booking page. The team can confirm the flat and where to meet in Kishangarh." },
        ]}
      />

      <PageAction
        title={<>Get to know a <em>Dhanyashree home</em></>}
        description="Explore our current projects or arrange a viewing at Sunrise Manor."
        primary={{ href: "/residences/", label: "Explore residences" }}
        secondary={{ href: "/book-a-visit/", label: "Book a visit" }}
      />
    </main>
  );
}
