import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { contact } from "@/lib/contact";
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

const anantamHref = residencePath(dhanyashreeAnantam.slug);
const anantamPlansHref = residencePlanPath(dhanyashreeAnantam.slug);
const visitHref = residenceBookingPath(sunriseManor.slug);
const heroElevation = dhanyashreeAnantam.photos[0];
const featuredLayout = dhanyashreeAnantam.floorPlans[0];

export default function HomePage() {
  return (
    <main className="home" id="main-content">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="frame home-hero-layout">
          <div className="home-hero-copy" data-enter>
            <p className="eyebrow">Apartments and independent floors</p>
            <h1 id="home-title">Find your home <em>in South Delhi.</em></h1>
            <p>Explore homes ready for a viewing and see the plans for our latest project in Shantikunj.</p>
            <div className="home-actions">
              <a className="button button-cream" href="#projects">
                Explore projects <ArrowDown size={18} aria-hidden="true" />
              </a>
              <Link className="text-link" href={visitHref}>Book a visit</Link>
            </div>
          </div>

          <figure className="home-hero-figure" data-arrive>
            <div className="home-hero-image">
              <Image
                src={heroElevation.src}
                alt={heroElevation.alt}
                fill
                preload
                sizes="(max-width: 800px) 92vw, 52vw"
              />
            </div>
            <figcaption>
              <span className="home-hero-caption-label">{heroElevation.caption}</span>
              <Link href={anantamHref}>
                <div>
                  <strong>{dhanyashreeAnantam.name}</strong>
                  <span>{dhanyashreeAnantam.neighbourhood} · {dhanyashreeAnantam.status}</span>
                </div>
                <span className="home-hero-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <nav className="home-quick-links" aria-label="Jump to a project">
        <div className="frame home-quick-inner">
          {residences.map(({ slug, name, status }, index) => (
            <a href={"#project-" + slug} key={slug}>
              <span className="home-quick-meta">
                <span className="home-quick-index" aria-hidden="true">0{index + 1}</span>
                <span>{status}</span>
              </span>
              <strong>{name}</strong>
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      <section className="home-projects" id="projects" aria-labelledby="home-projects-title">
        <div className="frame">
          <header className="home-section-heading" data-reveal>
            <div>
              <p className="eyebrow">South Delhi portfolio</p>
              <h2 id="home-projects-title">Our <em>projects.</em></h2>
            </div>
            <Link className="text-link home-section-link" href="/residences/">View the residence directory</Link>
          </header>

          <ul className="home-project-grid">
            {residences.map((residence, index) => {
              const id = "project-" + residence.slug;
              const sold = residence.status === "Sold out";
              const construction = residence.status === "Under construction";

              return (
                <li id={id} key={residence.slug} data-reveal>
                  <Link
                    className="home-project-card"
                    data-sold={sold}
                    href={residencePath(residence.slug)}
                    aria-labelledby={id + "-name"}
                    aria-describedby={id + "-status " + id + "-summary"}
                  >
                    <PhotoFrame photo={residence.photos[0]} className="home-project-image" sizes="(max-width: 760px) 92vw, 32vw" />
                    <div className="home-project-copy">
                      <div className="home-project-topline">
                        <span className="listing-status" id={id + "-status"} data-sold={sold} data-construction={construction}>{residence.status}</span>
                        <span className="home-project-index" aria-hidden="true">0{index + 1}</span>
                      </div>
                      <h3 id={id + "-name"}>{residence.name}</h3>
                      <div className="home-project-information" id={id + "-summary"}>
                        <p>{residence.neighbourhood}</p>
                        <p>{[residence.configuration, residence.area, construction ? "Price on call" : residence.price].filter(Boolean).join(" · ")}</p>
                      </div>
                      <span className="home-project-action" aria-hidden="true">View project <ArrowUpRight size={18} /></span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="home-layouts" id="anantam-layouts" aria-labelledby="home-layouts-title">
        <div className="frame home-layouts-grid">
          <div className="home-layouts-copy" data-reveal>
            <p className="eyebrow">Under construction · Shantikunj</p>
            <h2 id="home-layouts-title">Dhanyashree <em>Anantam</em></h2>
            <p>Choose between three- and four-bedroom layouts. Review the elevation and furnished plan renderings, or call for pricing and unit details.</p>
            <dl className="home-layout-facts">
              {dhanyashreeAnantam.layouts.map(({ configuration, area }) => (
                <div key={configuration}>
                  <dt>{configuration}</dt>
                  <dd>{area}</dd>
                </div>
              ))}
            </dl>
            <div className="home-actions">
              <Link className="button button-brown" href={anantamPlansHref}>View layouts <ArrowUpRight size={17} aria-hidden="true" /></Link>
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

      <section className="home-viewing" aria-labelledby="home-viewing-title">
        <div className="frame home-viewing-grid">
          <div className="home-viewing-images" data-reveal>
            <PhotoFrame photo={sunrisePhotos.kitchen} className="home-viewing-kitchen" />
            <PhotoFrame photo={sunrisePhotos.balcony} className="home-viewing-balcony" />
          </div>
          <div className="home-viewing-copy" data-reveal>
            <p className="eyebrow">Ready to move in</p>
            <h2 id="home-viewing-title">Visit <em>Sunrise Manor.</em></h2>
            <p className="home-project-location"><MapPin size={17} aria-hidden="true" />{sunriseManor.neighbourhood}</p>
            <p>See the 2 BHK at Sunrise Manor in person. Walk through the flat and ask the team to show you the lift access and parking arrangement.</p>
            <div className="home-actions">
              <Link className="button button-brown" href={visitHref}>Book a visit <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link className="text-link" href={residencePath(sunriseManor.slug)}>See property details</Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Questions about our projects"
        questions={[
          { question: "What is available to view now?", answer: "Sunrise Manor is a ready-to-move-in 2 BHK in Kishangarh, Vasant Kunj. Use the booking page to request a viewing time." },
          { question: "What are the layouts at Dhanyashree Anantam?", answer: "Dhanyashree Anantam is under construction in Shantikunj. The listed layouts are 3 BHK at 150 sq yd and 4 BHK at 230 sq yd." },
          { question: "How can I get pricing for Dhanyashree Anantam?", answer: "Pricing is available by phone. Call the sales team with your preferred bedroom configuration." },
        ]}
      />

      <PageAction
        title={<>Talk to <em>our team.</em></>}
        description="Ask about pricing, layout details or the right time for a property viewing."
        primary={{ href: contact.phoneLink, label: "Call " + contact.phone }}
        secondary={{ href: "/contact/", label: "Contact options" }}
      />
    </main>
  );
}
