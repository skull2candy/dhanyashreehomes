"use client";

import { useState } from "react";
import Link from "next/link";
import { residencePath, residences } from "@/lib/residences";
import { PhotoFrame } from "./photo-frame";

const listingTypes = [
  { type: "Apartment", label: "Apartments" },
  { type: "Independent floor", label: "Independent floors" },
] as const;
const availableTypes = listingTypes.filter(({ type }) =>
  residences.some((residence) => residence.type === type),
);
const filters = [{ type: "all", label: "All homes" } as const, ...availableTypes];
type Filter = (typeof filters)[number]["type"];

export function ResidenceDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? residences : residences.filter((residence) => residence.type === filter);
  const singleListing = residences.length === 1;
  const CardHeading = availableTypes.length > 1 ? "h3" : "h2";

  return (
    <div className="directory">
      {availableTypes.length > 1 && (
        <div className="directory-tools">
          <h2 id="portfolio">Explore the portfolio</h2>
          <div className="filters" role="group" aria-label="Filter residences by type">
            {filters.map(({ type, label }) => (
              <button type="button" key={type} aria-pressed={type === filter} onClick={() => setFilter(type)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className="visually-hidden" role="status">{shown.length} {shown.length === 1 ? "residence" : "residences"} shown</p>
      <ul className="residence-list" key={filter} data-single={singleListing} data-filter-results>
        {shown.map((residence) => (
          <li key={residence.slug}>
            <Link
              className="residence-card"
              href={residencePath(residence.slug)}
              aria-labelledby={"card-" + residence.slug}
              aria-describedby={"card-place-" + residence.slug + " card-status-" + residence.slug + " card-facts-" + residence.slug}
            >
              <PhotoFrame
                photo={residence.photos[0]}
                className="residence-card-image"
                sizes={singleListing ? "(max-width: 640px) 100vw, 46vw" : "(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"}
              />
              <div className="residence-card-copy">
                <span className="listing-status" id={"card-status-" + residence.slug}>{residence.status}</span>
                <CardHeading id={"card-" + residence.slug}>{residence.name}</CardHeading>
                <p id={"card-place-" + residence.slug}>{residence.neighbourhood}</p>
                <dl className="residence-card-facts" id={"card-facts-" + residence.slug}>
                  <div><dt>Price</dt><dd>{residence.price}</dd></div>
                  <div><dt>Layout</dt><dd>{residence.configuration}</dd></div>
                  <div><dt>Flat size</dt><dd>{residence.area}</dd></div>
                </dl>
                <span className="text-link" aria-hidden="true">View residence</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
