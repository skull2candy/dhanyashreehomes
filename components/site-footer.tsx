import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, whatsappLink } from "@/lib/contact";
import { residencePath, residences } from "@/lib/residences";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-content">
          <div className="footer-brand-panel">
            <Image
              className="footer-brand-image"
              src="/images/footer-entrance.webp"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 44vw"
            />
            <div className="footer-brand-content">
              <Link className="footer-home" href="/">
                <span className="brand-mark" aria-hidden="true">
                  <Image src="/images/logo.jpeg" alt="" width={342} height={341} />
                </span>
                <span className="footer-wordmark">Dhanyashree <em>Homes</em></span>
              </Link>
              <p>Apartments and independent floors in South Delhi, established in 2019.</p>
              <Link className="footer-text-link" href="/about/">About us <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
            <span className="footer-image-note">Architectural concept</span>
          </div>
          <nav className="footer-column" aria-labelledby="footer-residences-title">
            <h2 id="footer-residences-title"><Link href="/residences/">Residences</Link></h2>
            <ul className="footer-residences">
              {residences.map((residence) => (
                <li key={residence.slug}>
                  <Link href={residencePath(residence.slug)}>
                    <span>{residence.name}</span>
                    {residence.status !== "Ready to move in" && <span className="footer-listing-status">{residence.status}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <section className="footer-column" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title"><Link href="/contact/">Get in touch</Link></h2>
            <address className="footer-contact">
              <a href={contact.phoneLink}><Phone size={17} aria-hidden="true" />{contact.phone}</a>
              <a href={"mailto:" + contact.email}><Mail size={17} aria-hidden="true" />Email our team</a>
              <a href={whatsappLink("Hello Dhanyashree Homes, I’d like to ask about a residence.")}>
                <MessageCircle size={17} aria-hidden="true" />WhatsApp
              </a>
              <p><MapPin size={17} aria-hidden="true" />{contact.location}</p>
            </address>
            <Link className="button footer-visit" href="/book-a-visit/">Book a visit</Link>
          </section>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Dhanyashree Homes Pvt. Ltd.</p>
          <nav className="footer-social" aria-label="Social media">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={contact.youtube} target="_blank" rel="noopener noreferrer">YouTube <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
          <a className="footer-back-to-top footer-text-link" href="#main-content">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
