import Link from "next/link";

export default function NotFound() {
  return (
    <main className="frame not-found" id="main-content" data-enter>
      <p className="eyebrow">Page not found</p>
      <h1>Let’s get you <em>home.</em></h1>
      <Link className="button button-brown" href="/residences/">Browse residences</Link>
    </main>
  );
}
