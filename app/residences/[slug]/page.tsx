import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { residenceContent } from "@/lib/residence-content";
import { findResidence, residenceBookingPath, residencePath, residences } from "@/lib/residences";

type ResidencePageProps = { params: Promise<{ slug: string }> };

const sections = [
  { id: "overview", label: "Overview" },
  { id: "layout", label: "Layout and features" },
  { id: "neighbourhood", label: "Neighbourhood" },
  { id: "viewing", label: "Viewing guide" },
  { id: "questions", label: "FAQs" },
];

export function generateStaticParams() {
  return residences.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ResidencePageProps): Promise<Metadata> {
  const residence = findResidence((await params).slug);
  if (!residence) notFound();
  const image = residence.image ?? residenceContent[residence.slug].illustration;

  return {
    title: residence.name,
    description: residence.description,
    alternates: { canonical: residencePath(residence.slug) },
    openGraph: {
      title: residence.name + " | Dhanyashree Homes",
      description: residence.description,
      ...(image && { images: [{ url: image.src, alt: image.alt }] }),
    },
  };
}

export default async function ResidencePage({ params }: ResidencePageProps) {
  const residence = findResidence((await params).slug);
  if (!residence) notFound();
  const content = residenceContent[residence.slug];
  const image = residence.image ?? content.illustration;
  const visitHref = residenceBookingPath(residence.slug);
  const otherResidences = residences.filter(({ slug }) => slug !== residence.slug);
  const nearby = otherResidences.filter(({ neighbourhood }) => neighbourhood === residence.neighbourhood);
  const related = (nearby.length ? nearby : otherResidences.filter(({ type }) => type === residence.type)).slice(0, 2);

  return (
    <main id="main-content">
      <section className="project-header" aria-labelledby="project-title">
        <div className="frame">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/residences/">Residences</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{residence.name}</span>
          </nav>
          <div className="project-heading" key={residence.slug} data-enter>
            <p className="eyebrow"><MapPin size={17} aria-hidden="true" />{residence.neighbourhood}</p>
            <h1 id="project-title">{residence.name}</h1>
            <p>{residence.description}</p>
            <Link className="button button-cream" href={visitHref}>Book a visit</Link>
          </div>
          <dl className="project-facts" data-enter>
            <div><dt>Residence type</dt><dd>{residence.type}</dd></div>
            <div><dt>Configuration</dt><dd>{residence.configuration}</dd></div>
            <div><dt>Area</dt><dd>{residence.area}</dd></div>
          </dl>
        </div>
      </section>

      <nav className="frame section-nav" aria-label="On this page">
        {sections.map(({ id, label }) => <a href={"#" + id} key={id}>{label}</a>)}
      </nav>

      <section className="frame project-details project-overview" data-has-image={Boolean(image)} aria-labelledby="overview">
        {image && (
          <figure className="project-image" data-reveal>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 100vw, 52vw" />
            <figcaption className="photo-caption">{residence.image ? "Project rendering" : "Illustrative interior concept"}</figcaption>
          </figure>
        )}
        <div className="project-highlights editorial-prose" data-reveal>
          <h2 id="overview">{content.overviewTitle}</h2>
          {content.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <ContentSection id="layout" title={<>Layout and <em>features</em></>} tone="cream">
        <ul className="project-feature-list" data-reveal>
          {residence.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <DetailGrid items={content.layout} />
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

      <ContentSection id="other-residences" title={<>Other residences <em>to compare</em></>} tone="cream">
        <DetailGrid items={related.map((project) => ({
          title: project.name,
          description: [project.neighbourhood, project.configuration, project.area].join(" · "),
          action: { href: residencePath(project.slug), label: "View " + project.name },
        }))} />
      </ContentSection>

      <PageAction
        title={<>See this residence <em>in person</em></>}
        description="Tell us which layout interests you and when you’d like to visit. Our team can confirm viewing options and share the relevant plans."
        primary={{ href: visitHref, label: "Book a visit" }}
        secondary={{ href: "/residences/", label: "Browse all residences" }}
      />
    </main>
  );
}
