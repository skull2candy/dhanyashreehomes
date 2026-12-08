import type { Metadata } from "next";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { ResidenceDirectory } from "@/components/residence-directory";
import {
  availableResidences,
  constructionResidences,
  residenceBookingPath,
  residencePath,
  residencePlanPath,
  soldResidences,
  sunriseManor,
} from "@/lib/residences";

export const metadata: Metadata = {
  title: "Residences in South Delhi",
  description: "View Sunrise Manor, Dhanyashree Anantam in Shantikunj, and the Ryhan Square project archive.",
  alternates: { canonical: "/residences/" },
};

const listingHref = residencePath(sunriseManor.slug);
const planHref = residencePlanPath(sunriseManor.slug);
const visitHref = residenceBookingPath(sunriseManor.slug);

export default function ResidencesPage() {
  return (
    <main id="main-content">
      <section className="page-banner" aria-labelledby="portfolio-title">
        <div className="frame page-banner-layout">
          <div data-enter>
            <p className="eyebrow">South Delhi portfolio</p>
            <h1 id="portfolio-title">Explore <em>residences.</em></h1>
            <p className="page-banner-lead">
              Browse ready-to-move-in homes in Kishangarh, upcoming 3 &amp; 4 BHK layouts in Shantikunj,
              and completed projects in Vasant Kunj.
            </p>
          </div>
          <div className="page-banner-panel" data-arrive>
            <dl className="page-banner-metrics" aria-label="Portfolio breakdown">
              <div>
                <dt>Ready now</dt>
                <dd>{availableResidences.length}<span>Kishangarh</span></dd>
              </div>
              <div>
                <dt>Upcoming</dt>
                <dd>{constructionResidences.length}<span>Shantikunj</span></dd>
              </div>
              <div>
                <dt>Completed</dt>
                <dd>{soldResidences.length}<span>Vasant Kunj</span></dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="frame portfolio-section" aria-label="Residence directory">
        <ResidenceDirectory />
      </section>

      <ContentSection id="review-the-listing" title={<>Review the home <em>before you go</em></>} tone="cream">
        <DetailGrid items={[
          { title: "See the property photos", description: "Look at the building from the lane, then see the rooms, kitchen and balcony outlook in the gallery.", action: { href: listingHref + "#gallery", label: "Open the Sunrise Manor gallery" } },
          { title: "Read the full-floor plan", description: "Find the numbered flats, room dimensions and shared areas. Ask the sales team which flat is available for your visit.", action: { href: planHref, label: "View the floor plan" } },
          { title: "Confirm the viewing details", description: "Ask about the exact flat area, the parking arrangement and where to meet in Kishangarh.", action: { href: visitHref, label: "Request a viewing" } },
        ]} />
      </ContentSection>

      <FaqSection
        title="Listing questions"
        questions={[
          { question: "What is currently listed?", answer: "Sunrise Manor is ready to move in at ₹60 lakh. Dhanyashree Anantam is under construction in Shantikunj, with 3 BHK and 4 BHK layouts and pricing available by phone." },
          { question: "What do the Sunrise Manor area figures refer to?", answer: "The 750–800 sq ft range refers to the flat. Approximately 700 sq yd is the size of the building plot." },
          { question: "Can I check the floor plan before deciding which flat to see?", answer: "Yes. The detail page shows the supplied full-floor plan with numbered flats. The team can match a viewing to a flat number on the plan." },
        ]}
      />

      <PageAction
        title={<>Arrange a <em>Sunrise Manor visit</em></>}
        description="Ask the sales team about available flats, a specific layout or a preferred viewing time."
        primary={{ href: visitHref, label: "Book a visit" }}
        secondary={{ href: "/contact/", label: "Contact the sales team" }}
      />
    </main>
  );
}
