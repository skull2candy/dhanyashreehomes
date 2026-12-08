import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { FloorPlanActions } from "@/components/floor-plan-actions";
import { PhotoFrame } from "@/components/photo-frame";
import { ResidenceGallery } from "@/components/residence-gallery";
import { residenceContent } from "@/lib/residence-content";
import { findResidence, residenceBookingPath, residencePath, residences } from "@/lib/residences";

type ResidencePageProps = { params: Promise<{ slug: string }> };

const sections = [
  { id: "gallery", label: "Photos" },
  { id: "overview", label: "Overview" },
  { id: "floor-plan", label: "Floor plan" },
  { id: "layout", label: "Layout and features" },
  { id: "neighbourhood", label: "Neighbourhood" },
  { id: "viewing", label: "Viewing guide" },
  { id: "questions", label: "FAQs" },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return residences.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ResidencePageProps): Promise<Metadata> {
  const residence = findResidence((await params).slug);
  if (!residence) notFound();
  const photo = residence.photos[0];

  return {
    title: residence.name,
    description: residence.description,
    alternates: { canonical: residencePath(residence.slug) },
    openGraph: {
      title: residence.name + " | Dhanyashree Homes",
      description: residence.description,
      images: [{ url: photo.src, alt: photo.alt }],
    },
  };
}

export default async function ResidencePage({ params }: ResidencePageProps) {
  const residence = findResidence((await params).slug);
  if (!residence) notFound();
  const content = residenceContent[residence.slug];
  const detailPhoto = residence.photos[1];
  const floorPlan = residence.floorPlan;
  const visitHref = residenceBookingPath(residence.slug);
  const otherResidences = residences.filter(({ slug }) => slug !== residence.slug);
  const nearby = otherResidences.filter(({ neighbourhood }) => neighbourhood === residence.neighbourhood);
  const related = (nearby.length ? nearby : otherResidences.filter(({ type }) => type === residence.type)).slice(0, 2);

  return (
    <main id="main-content">
      <section className="project-header project-visual-header" aria-labelledby="project-title">
        <div className="frame">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/residences/">Residences</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{residence.name}</span>
          </nav>
          <div className="project-header-layout">
            <div>
              <div className="project-heading" key={residence.slug} data-enter>
                <div className="listing-status">{residence.status}</div>
                <p className="eyebrow"><MapPin size={17} aria-hidden="true" />{residence.neighbourhood}</p>
                <h1 id="project-title">{residence.name}</h1>
                <p>{residence.description}</p>
              </div>
              <dl className="project-facts" data-enter>
                <div><dt>Price</dt><dd>{residence.price}</dd></div>
                <div><dt>Layout</dt><dd>{residence.configuration}</dd></div>
                <div><dt>Flat size</dt><dd>{residence.area}</dd></div>
                <div><dt>Plot size</dt><dd>{residence.plotArea}</dd></div>
              </dl>
              <div className="inventory-actions project-actions" data-enter>
                <Link className="button button-cream" href={visitHref}>Book a visit</Link>
                {floorPlan && <a className="text-link" href="#floor-plan">View the floor plan</a>}
              </div>
            </div>
            <ResidenceGallery key={residence.slug} name={residence.name} photos={residence.photos} />
          </div>
        </div>
      </section>

      <nav className="frame section-nav" aria-label="On this page">
        {sections.filter(({ id }) => id !== "floor-plan" || floorPlan).map(({ id, label }) => (
          <a href={"#" + id} key={id}>{label}</a>
        ))}
      </nav>

      <section className="frame project-details project-overview" aria-labelledby="overview">
        <div data-reveal>
          <p className="eyebrow">Residence overview</p>
          <h2 id="overview">{content.overviewTitle}</h2>
        </div>
        <div className="project-highlights editorial-prose" data-reveal>
          {content.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      {floorPlan && (
        <ContentSection
          id="floor-plan"
          title={<>The <em>floor plan</em></>}
          tone="cream"
        >
          <div className="floor-plan-layout">
            <figure className="floor-plan-drawing" data-reveal>
              <Image
                src={floorPlan.preview}
                width={floorPlan.width}
                height={floorPlan.height}
                alt={floorPlan.alt}
              />
              <figcaption>Supplied full-floor plan</figcaption>
            </figure>
            <div className="floor-plan-notes" data-reveal>
              <h3>Find your flat on the plan</h3>
              <p>The drawing numbers the flats and shows how the shared passage connects to the lift and stairs.</p>
              <p>Ask the sales team for the flat number before your visit. Use it to check room dimensions, kitchen placement and balcony access on the drawing.</p>
              <FloorPlanActions name={residence.name} plan={floorPlan} />
            </div>
          </div>
        </ContentSection>
      )}

      <ContentSection id="layout" title={<>Layout and <em>features</em></>} tone="cream">
        <div className={detailPhoto ? "design-story" : undefined}>
          {detailPhoto && <PhotoFrame photo={detailPhoto} className="project-amenity-photo" motion="reveal" />}
          <div>
            <ul className="project-feature-list" data-reveal>
              {residence.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            <DetailGrid items={content.layout} />
          </div>
        </div>
      </ContentSection>

      <ContentSection id="neighbourhood" title={<>Explore the <em>neighbourhood</em></>} intro={content.locationIntro}>
        <DetailGrid items={content.location} />
      </ContentSection>

      <ContentSection
        id="viewing"
        title={<>Make the most of <em>your visit</em></>}
        intro="Use these points to compare the plan with the home and building you see in person."
        tone="olive"
      >
        <DetailGrid items={content.visit} />
      </ContentSection>

      <FaqSection title="Questions about this residence" questions={content.questions} />

      {related.length > 0 && (
        <ContentSection id="other-residences" title={<>Other residences <em>to compare</em></>} tone="cream">
          <DetailGrid items={related.map((project) => ({
            title: project.name,
            description: [project.neighbourhood, project.configuration, project.area].join(" · "),
            photo: project.photos[0],
            action: { href: residencePath(project.slug), label: "View " + project.name },
          }))} />
        </ContentSection>
      )}

      <PageAction
        title={<>See this residence <em>in person</em></>}
        description="Give us a preferred date and time. The team can confirm the flat, building entrance and viewing arrangements."
        primary={{ href: visitHref, label: "Book a visit" }}
        secondary={{ href: "/residences/", label: "Browse all residences" }}
      />
    </main>
  );
}
