import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { ResidenceCard } from "@/components/residence-card";
import { contact } from "@/lib/contact";
import { sitePhotos } from "@/lib/photos";
import {
  dhanyashreeAnantam,
  residenceBookingPath,
  residencePath,
  residencePlanPath,
  residences,
  sunriseManor,
  sunrisePhotos,
} from "@/lib/residences";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const anantamPlansHref = residencePlanPath(dhanyashreeAnantam.slug);
const visitHref = residenceBookingPath(sunriseManor.slug);
const featuredLayout = dhanyashreeAnantam.floorPlans[0];

export default function HomePage() {
  return (
    <main className="home" id="main-content" tabIndex={-1}>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="frame home-hero-layout">
          <div className="home-hero-copy" data-enter>
            <p className="eyebrow">Dhanyashree Homes · Since 2019</p>
            <h1 id="home-title">Thoughtful homes <em>for South Delhi</em></h1>
            <p>
              Explore apartments and independent floors in Vasant Kunj and Shantikunj, designed around natural
              light, practical layouts, and everyday life.
            </p>
            <div className="home-actions">
              <a className="button button-cream" href="#projects">Explore residences</a>
              <Link className="text-link" href="/book-a-visit/">Book a visit</Link>
            </div>
          </div>

          <figure className="home-hero-figure" data-arrive>
            <div className="home-hero-image">
              <Image
                src={sitePhotos.about.src}
                alt={sitePhotos.about.alt}
                fill
                preload
                sizes="(max-width: 800px) 92vw, 48vw"
              />
            </div>
            <figcaption>{sitePhotos.about.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="home-projects" id="projects" tabIndex={-1} aria-labelledby="home-projects-title">
        <div className="frame">
          <header className="home-section-heading" data-reveal>
            <div>
              <h2 id="home-projects-title">Explore our <em>residences</em></h2>
              <p>Compare layouts, pricing and availability across South Delhi.</p>
            </div>
            <Link className="text-link home-section-link" href="/residences/">View residence directory</Link>
          </header>

          <ul className="residence-list">
            {residences.map((residence) => (
              <li key={residence.slug} data-reveal><ResidenceCard residence={residence} /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-viewing" aria-labelledby="home-viewing-title">
        <div className="frame home-viewing-grid">
          <div className="home-viewing-images" data-reveal>
            <PhotoFrame photo={sunrisePhotos.kitchen} className="home-viewing-kitchen" />
            <PhotoFrame photo={sunrisePhotos.balcony} className="home-viewing-balcony" />
          </div>
          <div className="home-viewing-copy" data-reveal>
            <p className="eyebrow">Ready to move in · Kishangarh</p>
            <h2 id="home-viewing-title">Walk through <em>Sunrise Manor.</em></h2>
            <p className="home-project-location"><MapPin size={17} aria-hidden="true" />{sunriseManor.neighbourhood}</p>
            <p>
              Inspect our newly constructed 2 BHK apartments in person. Review the floor plan before you arrive
              and see the lift access, parking arrangement, and finishes firsthand.
            </p>
            <ul className="home-viewing-specs">
              <li><Check size={16} aria-hidden="true" /><span><strong>2 BHK</strong> · 750–800 sq ft</span></li>
              <li><Check size={16} aria-hidden="true" /><span><strong>₹60 lakh</strong> · Registry property</span></li>
              <li><Check size={16} aria-hidden="true" /><span><strong>Lift access</strong> &amp; car parking available</span></li>
            </ul>
            <div className="home-actions">
              <Link className="button button-brown" href={visitHref}>Book a visit</Link>
              <Link className="text-link" href={residencePath(sunriseManor.slug)}>See property details</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-layouts" id="anantam-layouts" aria-labelledby="home-layouts-title">
        <div className="frame home-layouts-grid">
          <div className="home-layouts-copy" data-reveal>
            <p className="eyebrow">Upcoming in Shantikunj</p>
            <h2 id="home-layouts-title">Dhanyashree <em>Anantam</em></h2>
            <p>
              Explore our under-construction 3 and 4 BHK residences in Shantikunj. Compare elevation views and
              furnished cutaway plans, or speak with our team for pricing.
            </p>
            <dl className="home-layout-facts">
              {dhanyashreeAnantam.layouts.map(({ configuration, area }) => (
                <div key={configuration}>
                  <dt>{configuration}</dt>
                  <dd>{area}</dd>
                </div>
              ))}
            </dl>
            <div className="home-actions">
              <Link className="button button-cream" href={anantamPlansHref}>View layouts</Link>
              <a className="text-link home-phone-link" href={contact.phoneLink}><Phone size={16} aria-hidden="true" /> Call for price</a>
            </div>
          </div>

          <figure className="home-layout-preview" data-reveal>
            <div className="home-layout-plate">
              <Image
                src={featuredLayout.preview}
                width={featuredLayout.width}
                height={featuredLayout.height}
                sizes="(max-width: 800px) 92vw, 56vw"
                alt={featuredLayout.alt}
              />
            </div>
            <figcaption>{featuredLayout.heading} · {featuredLayout.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="home-philosophy" id="brand-story" aria-labelledby="brand-story-title">
        <div className="frame home-philosophy-grid">
          <div className="home-philosophy-media" data-reveal>
            <PhotoFrame
              photo={sitePhotos.materials}
              className="home-materials-frame"
              sizes="(max-width: 800px) 92vw, 42vw"
            />
          </div>
          <div className="home-philosophy-copy" data-reveal>
            <p className="eyebrow">Our approach · Founded 2019</p>
            <h2 id="brand-story-title">Homes shaped for <em>everyday life.</em></h2>
            <p className="home-philosophy-lead">
              Established under founding chair Apoorva Singh, Dhanyashree Homes builds residences in South Delhi
              with practical layouts and quiet attention to how rooms actually work together.
            </p>
            <ul className="home-philosophy-pillars">
              <li>
                <strong>Connected living spaces</strong>
                <span>Kitchens, dining areas, and bedrooms planned for natural flow and comfortable daily use.</span>
              </li>
              <li>
                <strong>Daylight &amp; outlook</strong>
                <span>Window placement, balconies, and orientations evaluated for light and cross-ventilation.</span>
              </li>
              <li>
                <strong>Beyond the front door</strong>
                <span>Lift access, stilt or dedicated parking, and straightforward routes to neighbourhood essentials.</span>
              </li>
            </ul>
            <div className="home-actions">
              <Link className="button button-brown" href="/about/">About Dhanyashree Homes</Link>
              <Link className="text-link" href="/contact/">Speak with our team</Link>
            </div>
          </div>
        </div>
      </section>

      <ContentSection
        id="how-it-works"
        title={<>From shortlist <em>to viewing</em></>}
        intro="A straightforward process designed around clear floor plans, in-person walkthroughs, and direct conversations."
        tone="cream"
      >
        <DetailGrid items={[
          {
            title: "Compare plans & neighbourhoods",
            description: "Browse residences across Vasant Kunj and Shantikunj, zoom into floor plans, and review configurations before setting up a visit.",
            action: { href: "/residences/", label: "Browse the directory" },
          },
          {
            title: "Walk the residence in person",
            description: "Request a private viewing time online via WhatsApp or phone. See daylight, room proportions, lift access, and parking firsthand.",
            action: { href: "/book-a-visit/", label: "Request a viewing" },
          },
          {
            title: "Review specs & paperwork directly",
            description: "Discuss unit availability, exact measurements, pricing breakdowns, and registry documents directly with the Dhanyashree Homes team.",
            action: { href: "/contact/", label: "Contact sales team" },
          },
        ]} />
      </ContentSection>

      <FaqSection
        title="Questions about Dhanyashree Homes"
        questions={[
          { question: "What types of homes does Dhanyashree Homes build?", answer: "We develop apartments and independent floors in South Delhi, currently spanning 2 BHK ready-to-move-in flats in Kishangarh and upcoming 3 & 4 BHK residences in Shantikunj." },
          { question: "What is available to view right now?", answer: "Sunrise Manor in Kishangarh, Vasant Kunj is newly constructed and ready to move in at ₹60 lakh. You can arrange a viewing directly from the Book a Visit page." },
          { question: "How do I get layouts and pricing for Dhanyashree Anantam?", answer: "Dhanyashree Anantam in Shantikunj offers 3 BHK (150 sq yd) and 4 BHK (230 sq yd) layouts. Call our sales team directly for current pricing and unit details." },
        ]}
      />

      <PageAction
        title={<>Talk to <em>our team.</em></>}
        description="Whether you are exploring South Delhi neighbourhoods, checking a floor plan, or scheduling a viewing, we are glad to help."
        primary={{ href: contact.phoneLink, label: "Call " + contact.phone }}
        secondary={{ href: "/contact/", label: "Contact options" }}
      />
    </main>
  );
}
