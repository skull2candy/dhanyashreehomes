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
import { availableResidences, findResidence, residenceBookingPath, residencePath, residences } from "@/lib/residences";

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
  const title = residence.status === "Sold out" ? residence.name + " (Sold out)" : residence.name;

  return {
    title,
    description: residence.description,
    alternates: { canonical: residencePath(residence.slug) },
    openGraph: {
      title: title + " | Dhanyashree Homes",
      description: residence.description,
      images: [{ url: photo.src, alt: photo.alt }],
    },
  };
}

export default async function ResidencePage({ params }: ResidencePageProps) {
  const residence = findResidence((await params).slug);
  if (!residence) notFound();
  const content = residenceContent[residence.slug];
  const soldOut = residence.status === "Sold out";
  const detailPhoto = residence.photos[1];
  const floorPlan = residence.floorPlan;
  const visitHref = residenceBookingPath(residence.slug);
  const availableHref = "/residences/#available";
  const otherResidences = availableResidences.filter(({ slug }) => slug !== residence.slug);
  const nearby = otherResidences.filter(({ neighbourhood }) => neighbourhood === residence.neighbourhood);
  const related = (nearby.length ? nearby : otherResidences.filter(({ type }) => type === residence.type)).slice(0, 2);
  const visibleSections = sections.filter(({ id }) => {
    if (id === "floor-plan") return Boolean(floorPlan);
    if (id === "viewing") return Boolean(content.visit) && !soldOut;
    return true;
  });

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
                <div className="listing-status" data-sold={soldOut}>{residence.status}</div>
                <p className="eyebrow"><MapPin size={17} aria-hidden="true" />{residence.neighbourhood}</p>
                <h1 id="project-title">{residence.name}</h1>
                <p>{residence.description}</p>
              </div>
              <dl className="project-facts" data-enter>
                {!soldOut && residence.price && <div><dt>Price</dt><dd>{residence.price}</dd></div>}
                <div><dt>Layout</dt><dd>{residence.configuration}</dd></div>
                {residence.area && <div><dt>Flat size</dt><dd>{residence.area}</dd></div>}
                {residence.plotArea && <div><dt>Plot size</dt><dd>{residence.plotArea}</dd></div>}
                {residence.handover && <div><dt>Handover</dt><dd>{residence.handover}</dd></div>}
                {residence.developer && <div><dt>Developer</dt><dd>{residence.developer.name}</dd></div>}
                {residence.tenure && <div><dt>Title</dt><dd>{residence.tenure}</dd></div>}
              </dl>
              <div className="inventory-actions project-actions" data-enter>
                <Link className="button button-cream" href={soldOut ? availableHref : visitHref}>
                  {soldOut ? "Browse available homes" : "Book a visit"}
                </Link>
                {floorPlan && <a className="text-link" href="#floor-plan">View the floor plan</a>}
              </div>
            </div>
            <ResidenceGallery key={residence.slug} name={residence.name} photos={residence.photos} />
          </div>
        </div>
      </section>

      <nav className="frame section-nav" aria-label="On this page">
        {visibleSections.map(({ id, label }) => (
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
          {residence.developer && (
            <a className="text-link" href={residence.developer.url}>
              View the original {residence.developer.name} project page
            </a>
          )}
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
              <figcaption>{floorPlan.caption}</figcaption>
            </figure>
            <div className="floor-plan-notes" data-reveal>
              <h3>{floorPlan.heading}</h3>
              {floorPlan.notes.map((note) => <p key={note}>{note}</p>)}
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

      {content.visit && !soldOut && (
        <ContentSection
          id="viewing"
          title={<>Make the most of <em>your visit</em></>}
          intro="Use these points to compare the plan with the home and building you see in person."
          tone="olive"
        >
          <DetailGrid items={content.visit} />
        </ContentSection>
      )}

      <FaqSection title="Questions about this residence" questions={content.questions} />

      {related.length > 0 && (
        <ContentSection id="other-residences" title={<>Other residences <em>to compare</em></>} tone="cream">
          <DetailGrid items={related.map((project) => ({
            title: project.name,
            description: [project.neighbourhood, project.configuration, project.area].filter(Boolean).join(" · "),
            photo: project.photos[0],
            action: { href: residencePath(project.slug), label: "View " + project.name },
          }))} />
        </ContentSection>
      )}

      {soldOut ? (
        <PageAction
          title={<>Explore <em>available homes</em></>}
          description={residence.name + " is sold out. View homes currently available through Dhanyashree Homes."}
          primary={{ href: availableHref, label: "Browse available homes" }}
        />
      ) : (
        <PageAction
          title={<>See this residence <em>in person</em></>}
          description="Give us a preferred date and time. The team can confirm the flat, building entrance and viewing arrangements."
          primary={{ href: visitHref, label: "Book a visit" }}
          secondary={{ href: "/residences/", label: "Browse all residences" }}
        />
      )}
    </main>
  );
}
