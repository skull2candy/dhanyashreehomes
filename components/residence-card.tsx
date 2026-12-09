import Link from "next/link";
import { residencePath, type Residence } from "@/lib/residences";
import { PhotoFrame } from "./photo-frame";

export function ResidenceCard({ residence }: { residence: Residence }) {
  const sold = residence.status === "Sold out";
  const construction = residence.status === "Under construction";
  const id = "project-" + residence.slug;

  return (
    <Link
      className="residence-card"
      data-sold={sold}
      id={id}
      href={residencePath(residence.slug)}
      aria-labelledby={id + "-name"}
      aria-describedby={id + "-status " + id + "-place " + id + "-facts"}
    >
      <PhotoFrame
        photo={residence.photos[0]}
        className="residence-card-image"
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw"
      />
      <div className="residence-card-copy">
        <span className="listing-status" id={id + "-status"} data-sold={sold} data-construction={construction}>
          {residence.status}
        </span>
        <h3 id={id + "-name"}>{residence.name}</h3>
        <p id={id + "-place"}>{residence.neighbourhood}</p>
        <dl className="residence-card-facts" id={id + "-facts"}>
          {residence.layouts ? (
            residence.layouts.map(({ configuration, area }) => <div key={configuration}><dt>{configuration}</dt><dd>{area}</dd></div>)
          ) : (
            <div><dt>Layout</dt><dd>{residence.configuration}</dd></div>
          )}
          {residence.area && <div><dt>Flat size</dt><dd>{residence.area}</dd></div>}
          {!sold && residence.price && <div><dt>Price</dt><dd>{residence.price}</dd></div>}
          {sold && <div><dt>Home type</dt><dd>{residence.type}</dd></div>}
        </dl>
        <span className="text-link" aria-hidden="true">
          {sold ? "View completed project" : construction ? "View layouts and details" : "View residence"}
        </span>
      </div>
    </Link>
  );
}
