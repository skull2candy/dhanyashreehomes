import type { Metadata } from "next";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { FeaturedResidence } from "@/components/featured-residence";
import { PhotoFrame } from "@/components/photo-frame";
import { ResidenceDirectory } from "@/components/residence-directory";
import { sitePhotos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Residences in South Delhi",
  description: "Explore apartments and independent floors in Chattarpur, Vasant Kunj and Shantikunj.",
  alternates: { canonical: "/residences/" },
};

export default function ResidencesPage() {
  return (
    <main id="main-content">
      <section className="frame portfolio-section" aria-labelledby="portfolio-title">
        <div className="section-intro" data-enter>
          <div>
            <p className="eyebrow">The residences</p>
            <h1 id="portfolio-title">Find your <em>place.</em></h1>
          </div>
          <p>Compare five South Delhi addresses by residence type, bedroom count and published area.</p>
        </div>

        <PhotoFrame photo={sitePhotos.portfolio} className="portfolio-landscape" sizes="100vw" motion="arrive" />

        <nav className="section-nav" aria-label="On this page">
          <a href="#portfolio">Directory</a>
          <a href="#flagship">Featured residence</a>
          <a href="#neighbourhoods">Neighbourhoods</a>
          <a href="#compare-plans">Buyer’s guide</a>
          <a href="#questions">FAQs</a>
        </nav>
        <ResidenceDirectory />
      </section>

      <ContentSection
        id="flagship"
        title={<>A signature <em>Chattarpur address</em></>}
        intro="At Magnolia’s, compare several bedroom configurations within one development and see how the balconies and shared rooftop relate to the apartment plans."
        tone="cream"
      >
        <FeaturedResidence />
      </ContentSection>

      <ContentSection id="neighbourhoods" title={<>Compare by <em>neighbourhood</em></>}>
        <DetailGrid items={[
          { title: "Chattarpur", description: "Magnolia’s has the broadest published choice of bedroom configurations in this portfolio. Its two-, three- and four-bedroom apartments range from 1,000 to 2,500 sq ft, with generous balconies and shared rooftop space.", action: { href: "/residences/magnolias-chattarpur/", label: "Read the Magnolia’s project guide" } },
          { title: "Vasant Kunj", description: "Quartz is a 1,200 sq ft two-bedroom independent floor. The main points to compare are the open kitchen and living area, practical storage and how you arrive from the covered parking area.", action: { href: "/residences/dhanyashree-quartz/", label: "Read the Quartz project guide" } },
          { title: "Shantikunj", description: "Shantikunj offers the most variety of residence types in the portfolio. The Aralias lists four-bedroom independent floors, Emporia offers three-bedroom apartments, and Midtown lists two- and three-bedroom apartments.", action: { href: "#portfolio", label: "Compare all five residences" } },
        ]} />
      </ContentSection>

      <ContentSection
        id="compare-plans"
        title={<>How to compare <em>the plans</em></>}
        intro="Use the directory to choose a starting point, then review the detailed floor plan and specifications for the home you want to view."
        tone="olive"
      >
        <DetailGrid items={[
          { title: "Match rooms to needs", description: "List the rooms you need for sleeping, work, hosting and storage. Check the usable width of each room and how it connects to the rest of the home, from the entry to the kitchen and balconies." },
          { title: "Use comparable area measurements", description: "The directory uses published project areas. Ask the team how the area is measured for each shortlisted unit, which parts of the home it covers, and whether the dimensioned plans use the same basis." },
          { title: "Check the building features you’ll use", description: "Identify which outdoor areas are private, which amenities are shared, and how parking and lift access are arranged. Ask for the details associated with the particular floor or apartment." },
          { title: "Review the route to the address", description: "Test an everyday trip from the project to work, school, a Metro station or regular shopping. Allow time to look at the building entrance and the stretch between the home and the main road." },
        ]} />
      </ContentSection>

      <FaqSection
        title="Questions about the portfolio"
        questions={[
          { question: "Which projects offer two bedrooms?", answer: "Magnolia’s, Quartz and Midtown list a two-bedroom configuration. Their locations and types differ, so compare the individual plans and check which units are currently available." },
          { question: "Which projects have four-bedroom homes?", answer: "Magnolia’s includes four-bedroom apartments and The Aralias is listed as a four-bedroom independent floor. Check the specific room sizes, outdoor space and arrival route at each address." },
          { question: "How should I read a published area range?", answer: "The range shows the areas listed for that project. Ask for the area and dimensioned plan of the home you want to view, and confirm how the team measures and presents that area." },
          { question: "Where can I get pricing and current availability?", answer: "Contact the sales team with the project name and your preferred bedroom configuration. Ask for current available options, a written price breakdown and any costs associated with the unit." },
        ]}
      />

      <PageAction
        title={<>Have a <em>shortlist?</em></>}
        description="Open a project page to book with that residence already selected, or contact us for help comparing floor plans."
        primary={{ href: "/book-a-visit/", label: "Book a visit" }}
        secondary={{ href: "/contact/", label: "Ask about the residences" }}
      />
    </main>
  );
}
