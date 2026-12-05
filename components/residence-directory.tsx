"use client";

import { useState } from "react";
import Link from "next/link";
import { residencePath, residences } from "@/lib/residences";
import { PhotoFrame } from "./photo-frame";

const filters = [
  { type: "all", label: "All homes" },
  { type: "Apartment", label: "Apartments" },
  { type: "Independent floor", label: "Independent floors" },
] as const;

type Filter = (typeof filters)[number]["type"];

export function ResidenceDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? residences : residences.filter((residence) => residence.type === filter);

  return (
    <div className="directory">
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
      <p className="visually-hidden" role="status">{shown.length} residences shown</p>
      <ul className="residence-list" key={filter} data-filter-results>
        {shown.map((residence) => (
          <li key={residence.slug}>
            <Link
              className="residence-card"
              href={residencePath(residence.slug)}
              aria-labelledby={"card-" + residence.slug}
              aria-describedby={"card-type-" + residence.slug + " card-place-" + residence.slug + " card-facts-" + residence.slug}
            >
              <PhotoFrame
                photo={residence.photos[0]}
                className="residence-card-image"
                sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <div className="residence-card-copy">
                <p className="residence-card-type" id={"card-type-" + residence.slug}>{residence.type}</p>
                <h3 id={"card-" + residence.slug}>{residence.name}</h3>
                <p id={"card-place-" + residence.slug}>{residence.neighbourhood}</p>
                <dl className="residence-card-facts" id={"card-facts-" + residence.slug}>
                  <div><dt>Configuration</dt><dd>{residence.configuration}</dd></div>
                  <div><dt>Published area</dt><dd>{residence.area}</dd></div>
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
