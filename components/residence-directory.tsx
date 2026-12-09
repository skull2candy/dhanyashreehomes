"use client";

import { useState } from "react";
import { availableResidences, constructionResidences, soldResidences, type Residence } from "@/lib/residences";
import { ResidenceCard } from "./residence-card";

const listingTypes = [
  { type: "Apartment", label: "Apartments" },
  { type: "Independent floor", label: "Independent floors" },
] as const;
const availableTypes = listingTypes.filter(({ type }) => availableResidences.some((residence) => residence.type === type));
const filters = [{ type: "all", label: "All homes" } as const, ...availableTypes];
type Filter = (typeof filters)[number]["type"];

function ResidenceCards({ items }: { items: readonly Residence[] }) {
  return (
    <ul className="residence-list" data-filter-results>
      {items.map((residence) => (
        <li key={residence.slug}><ResidenceCard residence={residence} /></li>
      ))}
    </ul>
  );
}

export function ResidenceDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? availableResidences : availableResidences.filter((residence) => residence.type === filter);

  return (
    <div className="directory">
      <div className="directory-current">
        <section className="directory-group" aria-labelledby="available">
          <div className="directory-tools">
            <h2 id="available" tabIndex={-1}>Available now</h2>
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
          {availableTypes.length > 1 && <p className="visually-hidden" role="status">{shown.length} {shown.length === 1 ? "residence" : "residences"} shown</p>}
          <ResidenceCards key={filter} items={shown} />
        </section>

        {constructionResidences.length > 0 && (
          <section className="directory-group" aria-labelledby="under-construction">
            <div className="directory-tools"><h2 id="under-construction" tabIndex={-1}>Under construction</h2></div>
            <ResidenceCards items={constructionResidences} />
          </section>
        )}
      </div>

      {soldResidences.length > 0 && (
        <section className="directory-group directory-archive" aria-labelledby="sold-out">
          <div className="directory-tools"><h2 id="sold-out" tabIndex={-1}>Completed projects</h2></div>
          <ResidenceCards items={soldResidences} />
        </section>
      )}
    </div>
  );
}
