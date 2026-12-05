import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { FeaturedResidence } from "@/components/featured-residence";
import { featuredResidence, findResidence } from "@/lib/residences";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <Image className="hero-image" src="/images/hero.webp" alt="" fill preload sizes="100vw" />
        <div className="frame hero-inner">
          <div className="hero-copy" data-enter>
            <p className="eyebrow hero-eyebrow">Residences in South Delhi</p>
            <h1 id="hero-title">Thoughtfully built.<em>Beautifully lived.</em></h1>
            <p className="hero-summary">
              Discover apartments and independent floors in Chattarpur, Vasant Kunj and Shantikunj.
            </p>
            <Link className="button button-cream" href="/residences/">Explore residences</Link>
          </div>
        </div>
        <span className="hero-caption">Architectural concept</span>
      </section>

      <nav className="frame home-links" aria-label="Explore Dhanyashree Homes">
        <Link href="/residences/" id="residences" data-reveal>
          <span>Residences</span>
          <p>Compare five South Delhi addresses.</p>
        </Link>
        <Link href="/about/" id="about" data-reveal>
          <span>About us</span>
          <p>Learn how we design our homes.</p>
        </Link>
        <Link href="/contact/" id="contact" data-reveal>
          <span>Contact</span>
          <p>Speak with our sales team.</p>
        </Link>
        <Link href="/book-a-visit/" data-reveal>
          <span>Book a visit</span>
          <p>See a residence in person.</p>
        </Link>
      </nav>

      <ContentSection
        id="featured-at-home"
        title={<>A closer look at <em>Magnolia’s</em></>}
        intro="In Chattarpur, open living areas, generous balconies and a landscaped rooftop give residents several ways to spend time outdoors."
      >
        <FeaturedResidence />
      </ContentSection>

      <ContentSection
        id="south-delhi"
        title={<>Three South Delhi <em>neighbourhoods</em></>}
        intro="The portfolio brings together residences in Chattarpur, Vasant Kunj and Shantikunj. Start with the places and daily journeys that matter to you."
        tone="cream"
      >
        <DetailGrid items={[
          { title: "Chattarpur", photo: featuredResidence.photos[1], description: "Magnolia’s offers two-, three- and four-bedroom apartments. Start here if you want to compare balcony space, shared rooftop amenities and several bedroom configurations at one address.", action: { href: "/residences/magnolias-chattarpur/", label: "Explore Magnolia’s" } },
          { title: "Vasant Kunj", photo: findResidence("dhanyashree-quartz")?.photos[0], description: "Dhanyashree Quartz is a two-bedroom independent floor with an open kitchen, fitted storage and covered parking. Review the layout if you want to see how a smaller home uses its living and dining space.", action: { href: "/residences/dhanyashree-quartz/", label: "Explore Quartz" } },
          { title: "Shantikunj", photo: findResidence("aralias-of-dhanyashree")?.photos[1], description: "Compare the larger four-bedroom Aralias floors, three-bedroom Emporia apartments, and compact two- and three-bedroom Midtown plans within the same locality.", action: { href: "/residences/#neighbourhoods", label: "Compare the neighbourhoods" } },
        ]} />
      </ContentSection>

      <ContentSection
        id="start-your-search"
        title={<>Start with how <em>you live</em></>}
        intro="A shortlist is easier to build when you know which rooms, building features and routes you will use most."
      >
        <DetailGrid items={[
          { title: "How many rooms will you use?", description: "Think about bedrooms, guests and work space. A two-bedroom plan can offer a flexible room for work or visitors. A larger plan may give you a separate study, guest bedroom or a quieter room for one household member." },
          { title: "Where do you want outdoor space?", description: "Compare a balcony or private terrace with a shared rooftop. Consider access from the living room, the space available for seating, sun exposure at the time you use it and how much privacy you prefer." },
          { title: "What makes arrival easier?", description: "Parking, lift access and the route between the gate and your home can shape every day. Ask to see them along with the apartment so you can picture coming home with groceries, luggage or visitors." },
        ]} />
      </ContentSection>

      <ContentSection
        id="search-to-visit"
        title={<>From browsing to <em>seeing a home</em></>}
        intro="Use the project guides to make a shortlist, then ask the sales team for the information you need to compare your options."
        tone="olive"
      >
        <DetailGrid items={[
          { title: "Browse layouts and addresses", description: "Filter the residence directory by apartments or independent floors, then open the individual pages for published sizes, features and neighbourhood notes.", action: { href: "/residences/", label: "Browse the residence directory" } },
          { title: "Ask for the details that matter", description: "Share the residence name and bedroom configuration you are considering. Ask about specific floor plans, the measurement behind the listed area and whether your preferred unit can be viewed.", action: { href: "/contact/", label: "Contact the sales team" } },
          { title: "Arrange a viewing", description: "Send your preferred day, time and questions via the booking page. On the visit, compare the plan with the rooms and check the parts of the building you expect to use.", action: { href: "/book-a-visit/", label: "See the booking page" } },
        ]} />
      </ContentSection>

      <FaqSection
        title="Getting started"
        questions={[
          { question: "Which areas does Dhanyashree Homes build in?", answer: "The residences shown here are in Chattarpur, Vasant Kunj and Shantikunj in South Delhi. Each project page describes the location and the everyday routes worth checking before you visit." },
          { question: "What is the difference between the portfolio categories?", answer: "Apartments are listed at Magnolia’s, Emporia and Midtown. Quartz and The Aralias are listed as independent floors. Review how each home is laid out and ask about lift access, parking and the spaces shared with other residents." },
          { question: "Can I request a plan before I visit?", answer: "Yes. Contact the team with the name of the project and the bedroom configuration you are considering. Ask for the available plans and the area listed for the specific unit you want to compare." },
          { question: "How do I book if I’m deciding between two residences?", answer: "On the booking page, select the residence you most want to see or choose the option for buyers who are still deciding. List any other projects and your date preferences in the message." },
        ]}
      />

      <PageAction
        title={<>See how a home <em>fits your day</em></>}
        description="Bring the questions that matter to you and look at the rooms, building and neighbourhood in person."
        primary={{ href: "/book-a-visit/", label: "Book a visit" }}
        secondary={{ href: "/about/", label: "About Dhanyashree Homes" }}
      />
    </main>
  );
}
