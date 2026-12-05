import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContentSection, DetailGrid, FaqSection, PageAction } from "@/components/content-sections";
import { PhotoFrame } from "@/components/photo-frame";
import { contact, whatsappLink } from "@/lib/contact";
import { sitePhotos } from "@/lib/photos";
import { featuredResidence } from "@/lib/residences";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Dhanyashree Homes sales team by phone, email or WhatsApp.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const [emailName, emailDomain] = contact.email.split("@");

  return (
    <main id="main-content">
      <section className="visit-section" aria-labelledby="contact-title">
        <div className="frame visit-layout">
          <div className="visit-story">
            <div className="visit-intro" data-enter>
              <p className="eyebrow">Sales enquiries</p>
              <h1 id="contact-title">Contact <em>our team.</em></h1>
              <p>Ask about floor plans, pricing or current availability at any of our residences.</p>
              <Link className="button button-brown" href="/book-a-visit/">Book a visit</Link>
            </div>
            <PhotoFrame photo={sitePhotos.contact} className="visit-photo" motion="arrive" />
          </div>
          <address className="contact-card" data-enter>
            <a href={contact.phoneLink}>
              <Phone size={20} aria-hidden="true" />
              <span><strong>Phone</strong>{contact.phone}</span>
            </a>
            <a href={"mailto:" + contact.email}>
              <Mail size={20} aria-hidden="true" />
              <span><strong>Email</strong>{emailName}<wbr />@{emailDomain}</span>
            </a>
            <a href={whatsappLink("Hello Dhanyashree Homes, I’d like to know more about your residences.")}>
              <MessageCircle size={20} aria-hidden="true" />
              <span><strong>WhatsApp</strong>{contact.whatsapp}</span>
            </a>
            <div>
              <MapPin size={20} aria-hidden="true" />
              <span><strong>Location</strong>{contact.location}</span>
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
          { title: "Floor plans and specifications", photo: sitePhotos.materials, description: "Tell us which residence and bedroom configuration you are considering. Request dimensioned plans, the area breakdown, and specifications for the kitchen, bathrooms or building features you want to compare." },
          { title: "Pricing and availability", photo: featuredResidence.photos[0], description: "Ask which units are available to view and request a current written price breakdown for your preferred configuration. If a balcony, floor level or parking arrangement matters to you, mention it as part of the enquiry." },
          { title: "Appointments and directions", photo: sitePhotos.visit, description: "Share the project you want to visit, a preferred day and the approximate time you can arrive. Ask for the project entrance, entry instructions and visitor parking so you can plan your journey.", action: { href: "/book-a-visit/", label: "Request an appointment" } },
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
          { title: "Send a WhatsApp message", description: "Use WhatsApp if you prefer to share your shortlist and availability in a short message. The booking page prepares a draft you can review and send.", action: { href: "/book-a-visit/", label: "Prepare a visit message" } },
        ]} />
      </ContentSection>

      <ContentSection id="enquiry-details" title={<>What to include in <em>your enquiry</em></>}>
        <div className="editorial-prose wide-prose" data-reveal>
          <p>
            Begin with the project or neighbourhood and the number of bedrooms you need. If you are comparing
            options, add the feature you care about most, such as outdoor space, work space, lift access or parking.
            This gives the team a useful starting point for discussing the plans.
          </p>
          <p>
            For a visit, tell us your preferred date and a time window that works for you. Mention any access
            requirements and ask for the exact meeting point. The portfolio includes several different addresses,
            so confirm the project location before travelling.
          </p>
        </div>
      </ContentSection>

      <FaqSection
        title="Contact questions"
        questions={[
          { question: "Can I enquire about more than one residence?", answer: "Yes. List the properties you are considering and say what you would like to compare. The team can discuss the available configurations, the differences in published area, and whether both can be viewed." },
          { question: "Which address should I use for a property viewing?", answer: "The contact page lists the company’s locality in Chattarpur. Ask for the exact address and entrance of the project you are visiting, particularly if your shortlisted home is in Vasant Kunj or Shantikunj." },
          { question: "Can I request unit specifications before visiting?", answer: "Contact the team with the project and layout you want to see. Ask for the floor plan and the written specifications associated with the unit so you can review them in advance." },
          { question: "How can I update a visit request?", answer: "Reply in the original WhatsApp or email conversation, or call and share the residence and appointment details. Include a new time window when asking to rearrange." },
        ]}
      />

      <PageAction
        title={<>Ready to see a <em>residence?</em></>}
        description="Choose a project and share a time that works for you."
        primary={{ href: "/book-a-visit/", label: "Book a visit" }}
        secondary={{ href: "/residences/", label: "Browse residences" }}
      />
    </main>
  );
}
