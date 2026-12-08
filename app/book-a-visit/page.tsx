import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { VisitForm } from "@/components/visit-form";
import { sitePhotos } from "@/lib/photos";
import { residencePlanPath, sunriseManor, sunrisePhotos } from "@/lib/residences";

export const metadata: Metadata = {
  title: "Book a Visit",
  description: "Arrange a private appointment to see Sunrise Manor in Kishangarh, Vasant Kunj, South Delhi.",
  alternates: { canonical: "/book-a-visit/" },
};

export default function BookVisitPage() {
  return (
    <main id="main-content">
      <section className="visit-section" aria-labelledby="visit-title">
        <div className="frame visit-layout">
          <div className="visit-story">
            <div className="visit-intro" data-enter>
              <p className="eyebrow">Private appointments</p>
              <h1 id="visit-title">Come see it <em>for yourself.</em></h1>
              <p>
                Arrange a viewing at Sunrise Manor in Kishangarh, or request layout and pricing details for
                Dhanyashree Anantam in Shantikunj.
              </p>
              <Link className="text-link" href="/contact/">Find other ways to get in touch</Link>
              <ol className="visit-steps">
                <li>
                  <div>
                    <strong>Pick a residence &amp; preference</strong>
                    <span>Select a project and tap a timing or topic chip if helpful.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Review the live WhatsApp draft</strong>
                    <span>Nothing is stored on this site; your draft updates as you type.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Confirm your meeting point</strong>
                    <span>Send in WhatsApp so the team can share the entrance &amp; flat details.</span>
                  </div>
                </li>
              </ol>
            </div>
            <PhotoFrame photo={sunrisePhotos.room} className="visit-photo" motion="arrive" />
          </div>
          <div id="request-visit">
            <Suspense fallback={<div className="visit-form form-loading" role="status">Loading the booking form…</div>}>
              <VisitForm />
            </Suspense>
          </div>
        </div>
      </section>

      <ContentSection
        id="how-viewings-work"
        title={<>How to arrange <em>a viewing</em></>}
        intro="Share a few details about the home you want to see, then coordinate the appointment with our team."
      >
        <DetailGrid items={[
          { title: "Review the floor plan", description: "If you have a particular layout in mind, include the flat number from the supplied plan in your message.", action: { href: residencePlanPath(sunriseManor.slug), label: "View the floor plan" } },
          { title: "Propose a time and share your questions", description: "Add a preferred day and time window in the message field. Include any specific plans or amenities you want to see, and mention any access needs before the team arranges the visit." },
          { title: "Review, send and confirm", description: "Continue to WhatsApp, review your draft, and send it when it is ready. The team can confirm the time, meeting point and which residence or floor can be viewed." },
        ]} />
      </ContentSection>

      <ContentSection
        id="viewing-checklist"
        title={<>Take a <em>viewing checklist</em></>}
        intro="Bring any measurements or questions you want to check against the apartment and plan."
        tone="cream"
      >
        <DetailGrid items={[
          { title: "Furniture and clearances", description: "Bring the dimensions of your sofa, dining table, bed or desk. Check where doors, windows and wardrobes open and whether there is room to move around your furniture." },
          { title: "Daylight and ventilation", description: "Notice the direction of the windows and balconies, which rooms get direct light, and how the kitchen and bathrooms ventilate. Ask whether you can view the preferred unit during daylight." },
          { title: "Entry, parking and lift", description: "Ask to see the route from the parking area to the flat. If you have a specific lift or entry requirement, include it in your viewing request." },
          { title: "The documents you want to compare", description: "Request the dimensioned floor plan, area breakdown, specifications and pricing details for the home you are considering. Keep each set of documents with the name of the residence and the unit you saw." },
        ]} />
      </ContentSection>

      <ContentSection id="after-the-viewing" title={<>After you’ve <em>seen the home</em></>}>
        <div className="design-story">
          <PhotoFrame photo={sitePhotos.materials} motion="reveal" />
          <div className="editorial-prose wide-prose" data-reveal>
            <p>
              Compare what you saw with the written plan and specifications. Note the rooms you would use most
              and how the spaces you share with other residents would fit into your day. If you visited several
              floors, record the unit or floor number alongside each set of notes.
            </p>
            <p>
              Follow up on questions about the plans, finishes, parking or available units with the person who
              arranged the viewing. If another configuration may suit you, ask to see its plan or arrange a second
              visit focused on the details you want to check.
            </p>
          </div>
        </div>
      </ContentSection>

      <FaqSection
        title="Site visit questions"
        questions={[
          { question: "Can I ask to see a particular flat?", answer: "Yes. Include the flat number and your preferred time window so the team can confirm whether it is available to view." },
          { question: "Can I bring family members to a viewing?", answer: "Mention who is coming when the team arranges your appointment so they can share the appropriate entry instructions and allow time for everyone to see the home." },
          { question: "What if I have a question before sending the form?", answer: "Use the contact page to call or email the sales team. You can ask about floor plans, accessibility, parking, or which layouts are currently available to view." },
          { question: "How will I know where to meet the team?", answer: "Confirm the exact address, project entrance and meeting point in your conversation with the team. If you are driving, also ask where to park before leaving." },
          { question: "What if my preferred time changes?", answer: "Reply in the confirmation conversation or call the team with your project and appointment details. Share a new time window so the team can discuss the next available option." },
        ]}
      />

      <PageAction
        title={<>Plan your <em>site visit</em></>}
        description="Tell us when you’d like to visit Sunrise Manor and what you’d like to see."
        primary={{ href: "#request-visit", label: "Go to the booking form" }}
        secondary={{ href: "/residences/", label: "Browse residences first" }}
      />
    </main>
  );
}
