import Link from "next/link";
import { featuredResidence, residencePath } from "@/lib/residences";
import { PhotoFrame } from "./photo-frame";

export function FeaturedResidence() {
  return (
    <article className="featured">
      <PhotoFrame photo={featuredResidence.photos[0]} className="featured-image" motion="reveal" />
      <div className="featured-content" data-reveal>
        <p className="eyebrow">Featured residence</p>
        <h3>{featuredResidence.name}</h3>
        <p className="featured-place">{featuredResidence.neighbourhood}</p>
        <p>{featuredResidence.description}</p>
        <dl className="featured-facts">
          <div><dt>Configuration</dt><dd>{featuredResidence.configuration}</dd></div>
          <div><dt>Area</dt><dd>{featuredResidence.area}</dd></div>
        </dl>
        <Link className="button button-brown" href={residencePath(featuredResidence.slug)}>View Magnolia’s</Link>
      </div>
    </article>
  );
}
