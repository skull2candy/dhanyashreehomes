import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="frame not-found" id="main-content">
      <div className="not-found-card" data-enter>
        <p className="eyebrow">404 · Page not found</p>
        <h1>Let’s get you <em>home.</em></h1>
        <p>
          The page you requested may have moved or is no longer listed. Explore our South Delhi residences
          or return to the home page.
        </p>
        <div className="not-found-actions">
          <Link className="button button-brown" href="/residences/">
            Browse residences <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="text-link" href="/">Back to home page</Link>
          <Link className="text-link" href="/contact/">Contact our team</Link>
        </div>
      </div>
    </main>
  );
}
