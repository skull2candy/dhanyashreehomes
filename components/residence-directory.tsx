"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { availableResidences, constructionResidences, residencePath, soldResidences, type Residence } from "@/lib/residences";
import { PhotoFrame } from "./photo-frame";

const listingTypes = [
  { type: "Apartment", label: "Apartments" },
  { type: "Independent floor", label: "Independent floors" },
] as const;
const availableTypes = listingTypes.filter(({ type }) =>
  availableResidences.some((residence) => residence.type === type),
);
const filters = [{ type: "all", label: "All homes" } as const, ...availableTypes];
type Filter = (typeof filters)[number]["type"];

function ResidenceCards({ items }: { items: readonly Residence[] }) {
  const singleListing = items.length === 1;

  return (
    <ul className="residence-list" data-single={singleListing} data-filter-results>
      {items.map((residence) => {
        const soldOut = residence.status === "Sold out";
        const underConstruction = residence.status === "Under construction";
        const id = "card-" + residence.slug;
        const layoutSizes = residence.layouts?.map(({ area }) => area).join(" / ");
        return (
          <li key={residence.slug}>
            <Link
              className="residence-card"
              data-sold={soldOut}
              href={residencePath(residence.slug)}
              aria-labelledby={id}
              aria-describedby={id + "-status " + id + "-place " + id + "-facts"}
            >
              <PhotoFrame
                photo={residence.photos[0]}
                className="residence-card-image"
                sizes={singleListing ? "(max-width: 640px) 100vw, 46vw" : "(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"}
              />
              <div className="residence-card-copy">
                <span className="listing-status" id={id + "-status"} data-sold={soldOut} data-construction={underConstruction}>
                  {residence.status}
                </span>
                <h3 id={id}>{residence.name}</h3>
                <p id={id + "-place"}>{residence.neighbourhood}</p>
                {singleListing && (
                  <ul className="card-highlights" aria-label="Key highlights">
                    {residence.highlights.slice(0, 4).map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
                <dl className="residence-card-facts" id={id + "-facts"}>
                  {!soldOut && residence.price && <div><dt>Price</dt><dd>{residence.price}</dd></div>}
                  <div><dt>Layout</dt><dd>{residence.configuration}</dd></div>
                  {residence.area && <div><dt>Flat size</dt><dd>{residence.area}</dd></div>}
                  {!residence.area && layoutSizes && <div><dt>Plot sizes</dt><dd>{layoutSizes}</dd></div>}
                  {soldOut && <div><dt>Home type</dt><dd>{residence.type}</dd></div>}
                </dl>
                <span className="text-link" aria-hidden="true">
                  {soldOut || underConstruction ? "View project" : "View residence"} <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ResidenceDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? availableResidences : availableResidences.filter((residence) => residence.type === filter);

  return (
    <div className="directory">
      <nav className="directory-summary" aria-label="Jump to availability group" data-enter>
        <a className="directory-jump" href="#available">
          Available now <span>{availableResidences.length}</span>
        </a>
        {constructionResidences.length > 0 && (
          <a className="directory-jump" href="#under-construction">
            Under construction <span>{constructionResidences.length}</span>
          </a>
        )}
        {soldResidences.length > 0 && (
          <a className="directory-jump" href="#sold-out">
            Sold-out archive <span>{soldResidences.length}</span>
          </a>
        )}
      </nav>

      <section className="directory-group" aria-labelledby="available">
        <div className="directory-tools">
          <h2 id="available">Available now</h2>
          {availableTypes.length > 1 && (
            <div className="filters" role="group" aria-label="Filter available residences by type">
              {filters.map(({ type, label }) => (
                <button type="button" key={type} aria-pressed={type === filter} onClick={() => setFilter(type)}>
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="visually-hidden" role="status">{shown.length} {shown.length === 1 ? "residence" : "residences"} shown</p>
        <ResidenceCards key={filter} items={shown} />
      </section>

      {constructionResidences.length > 0 && (
        <section className="directory-group" aria-labelledby="under-construction">
          <div className="directory-tools">
            <h2 id="under-construction">Under construction</h2>
          </div>
          <ResidenceCards items={constructionResidences} />
        </section>
      )}

      {soldResidences.length > 0 && (
        <section className="directory-group" aria-labelledby="sold-out">
          <div className="directory-tools">
            <h2 id="sold-out">Sold-out projects</h2>
          </div>
          <ResidenceCards items={soldResidences} />
        </section>
      )}
    </div>
  );
}
