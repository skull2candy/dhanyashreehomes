import Image from "next/image";
import Link from "next/link";
import { contact } from "@/lib/contact";
import { residencePath, residences } from "@/lib/residences";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-content">
          <div className="footer-brand">
            <Link href="/">
              <Image src="/images/logo.jpeg" alt="Dhanyashree Homes — We build you live" width={342} height={341} />
            </Link>
            <p>Apartments and independent floors across South Delhi.</p>
            <Link className="footer-about" href="/about/">About Dhanyashree Homes</Link>
          </div>
          <nav className="footer-links" aria-label="Residences">
            <h2><Link href="/residences/">Residences</Link></h2>
            {residences.map((residence) => (
              <Link key={residence.slug} href={residencePath(residence.slug)}>{residence.name}</Link>
            ))}
          </nav>
          <div className="footer-links">
            <h2><Link href="/contact/">Get in touch</Link></h2>
            <a href={contact.phoneLink}>{contact.phone}</a>
            <a href={"mailto:" + contact.email}>Email our team</a>
            <Link href="/book-a-visit/">Book a visit</Link>
            <span>{contact.location}</span>
            <div className="social-links">
              <a href={contact.instagram}>Instagram</a>
              <a href={contact.youtube}>YouTube</a>
            </div>
          </div>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} Dhanyashree Homes Pvt. Ltd.</p>
      </div>
    </footer>
  );
}
