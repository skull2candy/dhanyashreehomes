import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { residenceBookingPath, residencePath, residencePlanPath, residences, sunriseManor, sunrisePhotos } from "@/lib/residences";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const listingHref = residencePath(sunriseManor.slug);
const planHref = residencePlanPath(sunriseManor.slug);
const visitHref = residenceBookingPath(sunriseManor.slug);

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="inventory-hero" aria-labelledby="hero-title">
        <div className="frame inventory-hero-layout">
          <div className="inventory-hero-copy" data-enter>
            <p className="listing-status">{sunriseManor.status}</p>
            <h1 id="hero-title">Sunrise <em>Manor</em></h1>
            <p className="inventory-location"><MapPin size={18} aria-hidden="true" />{sunriseManor.neighbourhood}</p>
            <p className="inventory-hero-summary">{sunriseManor.description}</p>
            <dl className="inventory-hero-facts">
              <div><dt>Price</dt><dd>{sunriseManor.price}</dd></div>
              <div><dt>Layout</dt><dd>{sunriseManor.configuration}</dd></div>
              <div><dt>Flat size</dt><dd>{sunriseManor.area}</dd></div>
            </dl>
            <div className="inventory-actions">
              <Link className="button button-cream" href={listingHref}>
                Explore Sunrise Manor <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="text-link" href={planHref}>View the floor plan</Link>
            </div>
          </div>
          <figure className="inventory-hero-photo" data-arrive>
            <Image
              src={sunrisePhotos.building.src}
              alt={sunrisePhotos.building.alt}
              fill
              preload
              sizes="(max-width: 800px) 92vw, 48vw"
            />
            <figcaption className="photo-caption">{sunrisePhotos.building.caption}</figcaption>
          </figure>
        </div>
      </section>

      <nav className="frame home-links" aria-label="Explore Dhanyashree Homes">
        <Link href="/residences/" data-reveal>
          <span>Residences</span>
          <p>Available homes and sold-out projects.</p>
        </Link>
        <Link href={planHref} data-reveal>
          <span>Floor plan</span>
          <p>See the full floor and flat layouts.</p>
        </Link>
        <Link href="/contact/" data-reveal>
          <span>Contact</span>
          <p>Speak with our sales team.</p>
        </Link>
        <Link href={visitHref} data-reveal>
          <span>Book a visit</span>
          <p>See Sunrise Manor in person.</p>
        </Link>
      </nav>

      <ContentSection id="inside-sunrise-manor" title={<>Inside <em>Sunrise Manor</em></>} tone="cream">
        <DetailGrid items={[
          { title: "Kitchen", photo: sunrisePhotos.kitchen, description: "Beige cabinetry, a dark worktop and a tiled backsplash." },
          { title: "Interior rooms", photo: sunrisePhotos.windowRoom, description: "Unfurnished rooms with pale tiled floors and dark timber-framed windows." },
          { title: "Balcony", photo: sunrisePhotos.balcony, description: "The view from the balcony doorway towards nearby trees and buildings." },
        ]} />
        <Link className="button button-brown inventory-section-link" href={listingHref + "#gallery"}>View all property photos</Link>
      </ContentSection>

      <ContentSection id="projects" title="Projects">
        <DetailGrid
          items={residences.map((residence) => ({
            title: residence.name,
            photo: residence.photos[0],
            description: [
              residence.status === "Sold out" ? "Sold out" : "Available",
              residence.configuration,
              residence.neighbourhood,
            ].join(" · "),
            action: { href: residencePath(residence.slug), label: "View " + residence.name },
          }))}
        />
      </ContentSection>

      <ContentSection
        id="prepare-to-visit"
        title={<>Before <em>you visit</em></>}
        intro="Use the plan and photos to decide what you’d like the sales team to show you."
        tone="olive"
      >
        <DetailGrid items={[
          { title: "Identify the flat", description: "The floor plan shows eight numbered flats around the shared passage and lift. Ask which flat you’ll view and find its room dimensions on the drawing.", action: { href: planHref, label: "Open the floor-plan section" } },
          { title: "See parking and lift access", description: "Lift access and car parking are available. Ask to see the route from the parking area to the flat when you visit.", action: { href: visitHref, label: "Arrange a viewing" } },
          { title: "Ask about the price and registry", description: "Sunrise Manor is listed at ₹60 lakh as a registry property. Request the price breakdown and documents for the particular flat.", action: { href: "/contact/", label: "Contact the sales team" } },
        ]} />
      </ContentSection>

      <FaqSection
        title="Sunrise Manor at a glance"
        questions={[
          { question: "Where is Sunrise Manor?", answer: "The building is in Kishangarh, Vasant Kunj, South Delhi. The team can confirm the exact meeting point when you book a visit." },
          { question: "What size are the apartments?", answer: "This listing is for 2 BHK apartments of 750–800 sq ft. The building plot is approximately 700 sq yd." },
          { question: "Is the property ready to move in?", answer: "Yes. Sunrise Manor is newly constructed and listed as ready to move in." },
        ]}
      />

      <PageAction
        title={<>See Sunrise Manor <em>in person</em></>}
        description="Share a preferred day and time. The sales team can confirm the flat and where to meet."
        primary={{ href: visitHref, label: "Book a visit" }}
        secondary={{ href: "/about/", label: "About Dhanyashree Homes" }}
      />
    </main>
  );
}
