import Link from "next/link";

export default function NotFound() {
  return (
    <main className="frame not-found" id="main-content" tabIndex={-1}>
      <div className="not-found-card" data-enter>
        <h1>Page <em>not found</em></h1>
        <p>
          The page you requested may have moved or is no longer listed. Explore our South Delhi residences
          or return to the home page.
        </p>
        <div className="not-found-actions">
          <Link className="button button-brown" href="/residences/">Browse residences</Link>
          <Link className="text-link" href="/">Back to home page</Link>
          <Link className="text-link" href="/contact/">Contact our team</Link>
        </div>
      </div>
    </main>
  );
}
