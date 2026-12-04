import Image from "next/image";
import Link from "next/link";
import { featuredResidence, residencePath } from "@/lib/residences";

export function FeaturedResidence() {
  return (
    <article className="featured">
      <figure className="featured-image" data-reveal>
        {featuredResidence.image && (
          <Image
            src={featuredResidence.image.src}
            alt={featuredResidence.image.alt}
            fill
            sizes="(max-width: 800px) 100vw, 54vw"
          />
        )}
        <figcaption className="photo-caption">Project rendering</figcaption>
      </figure>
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
