"use client";

import { useState } from "react";
import Link from "next/link";
import { residencePath, residences } from "@/lib/residences";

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
            <Link className="residence-row" href={residencePath(residence.slug)}>
              <div className="row-name">
                <h3>{residence.name}</h3>
                <span>{residence.type}</span>
              </div>
              <span className="row-place">{residence.neighbourhood}</span>
              <span className="row-rooms">
                {residence.configuration}
                <span className="row-area">{residence.area}</span>
              </span>
              <span className="row-action" aria-hidden="true">View details</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
