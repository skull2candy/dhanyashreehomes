import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { contact, whatsappLink } from "@/lib/contact";
import { sitePhotos } from "@/lib/photos";
import { residenceBookingPath, residencePlanPath, sunriseManor, sunrisePhotos } from "@/lib/residences";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Dhanyashree Homes sales team by phone, email or WhatsApp.",
  alternates: { canonical: "/contact/" },
};

const visitHref = residenceBookingPath(sunriseManor.slug);

export default function ContactPage() {
  const [emailName, emailDomain] = contact.email.split("@");

  return (
    <main id="main-content">
      <section className="contact-banner" aria-labelledby="contact-title">
        <div className="frame visit-layout">
          <div className="visit-story">
            <div className="visit-intro" data-enter>
              <p className="eyebrow">Direct sales desk</p>
              <h1 id="contact-title">Contact <em>our team.</em></h1>
              <p>Ask about a Sunrise Manor viewing or call for Dhanyashree Anantam pricing, layouts and construction updates.</p>
              <Link className="button button-cream" href={visitHref}>Book a visit <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <PhotoFrame photo={sunrisePhotos.facade} className="visit-photo" motion="arrive" />
          </div>
          <address className="contact-card" data-enter>
            <a href={contact.phoneLink}>
              <Phone size={20} aria-hidden="true" />
              <span><strong>Direct Phone</strong>{contact.phone}</span>
              <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
            </a>
            <a href={"mailto:" + contact.email}>
              <Mail size={20} aria-hidden="true" />
              <span><strong>Email for Plans &amp; Specs</strong>{emailName}<wbr />@{emailDomain}</span>
              <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
            </a>
            <a href={whatsappLink("Hello Dhanyashree Homes, I’d like to know more about Sunrise Manor.")}>
              <MessageCircle size={20} aria-hidden="true" />
              <span><strong>WhatsApp Desk</strong>{contact.whatsapp}</span>
              <ArrowUpRight className="contact-card-arrow" size={18} aria-hidden="true" />
            </a>
            <div>
              <MapPin size={20} aria-hidden="true" />
              <span><strong>Sales Contact Locality</strong>{contact.location}</span>
            </div>
          </address>
        </div>
      </section>

      <ContentSection
        id="sales-enquiries"
        title={<>How we can <em>help you</em></>}
        intro="A project name and a few details about what you need will help the team answer your enquiry."
      >
        <DetailGrid items={[
          { title: "Floor plans and specifications", photo: sitePhotos.materials, description: "Open the supplied plan, then ask for the exact area and specifications for the flat you’re considering.", action: { href: residencePlanPath(sunriseManor.slug), label: "View the floor plan" } },
          { title: "Pricing and availability", photo: sunrisePhotos.building, description: "Ask which flats are available to view and request a written price breakdown. Mention any preferred floor level or parking needs." },
          { title: "Appointments and directions", photo: sunrisePhotos.balcony, description: "Share a preferred day and time. Ask for the building entrance, entry instructions and visitor parking before you set off.", action: { href: visitHref, label: "Request an appointment" } },
        ]} />
      </ContentSection>

      <ContentSection
        id="contact-options"
        title={<>Choose how to <em>get in touch</em></>}
        intro="Use the channel that suits the kind of answer you need."
        tone="cream"
      >
        <DetailGrid items={[
          { title: "Call for a conversation", description: "Phone is useful when you want to talk through a shortlist or confirm arrival instructions for a viewing. Have the residence name and your questions to hand.", action: { href: contact.phoneLink, label: "Call the sales team" } },
          { title: "Email for documents", description: "Use email to request floor plans, unit specifications or a written breakdown to share with your household. Include the residence name and your preferred floor or bedroom count if you know them.", action: { href: "mailto:" + contact.email, label: "Write an email" } },
          { title: "Send a WhatsApp message", description: "The booking page prepares a draft with your preferred day and any questions. You can review and send it in WhatsApp.", action: { href: visitHref, label: "Prepare a visit message" } },
        ]} />
      </ContentSection>

      <ContentSection id="enquiry-details" title={<>What to include in <em>your enquiry</em></>}>
        <div className="story-grid">
          <aside className="story-aside" data-reveal>
            <p className="story-aside-quote">
              Share the residence name, your preferred configuration, and <em>a time window.</em>
            </p>
            <p className="story-aside-meta">Helps our team confirm flat availability &amp; meeting point quickly</p>
          </aside>
          <div className="editorial-prose wide-prose" data-reveal>
            <p>
              Mention Sunrise Manor or Dhanyashree Anantam and the features you’d like to see, such as the balcony layout,
              lift access or parking. Share a flat number if you’ve already discussed one with the team.
            </p>
            <p>
              For a visit, tell us your preferred date and a time window that works for you. Mention any access
              requirements and confirm the exact meeting point before travelling.
            </p>
          </div>
        </div>
      </ContentSection>

      <FaqSection
        title="Contact questions"
        questions={[
          { question: "Can I ask to see more than one flat?", answer: "Tell the team which flat numbers or layouts you’re interested in. They can confirm which flats, if any, are available to view on the same visit." },
          { question: "Which address should I use for a property viewing?", answer: "Sunrise Manor is in Kishangarh, Vasant Kunj, South Delhi. Ask the sales team for the exact entrance and meeting point." },
          { question: "Can I request unit specifications before visiting?", answer: "Contact the team with the project and layout you want to see. Ask for the floor plan and the written specifications associated with the unit so you can review them in advance." },
          { question: "How can I update a visit request?", answer: "Reply in the original WhatsApp or email conversation, or call and share the residence and appointment details. Include a new time window when asking to rearrange." },
        ]}
      />

      <PageAction
        title={<>Ready to see a <em>residence?</em></>}
        description="Share a time that works for your Sunrise Manor viewing."
        primary={{ href: visitHref, label: "Book a visit" }}
        secondary={{ href: "/residences/", label: "Browse residences" }}
      />
    </main>
  );
}
