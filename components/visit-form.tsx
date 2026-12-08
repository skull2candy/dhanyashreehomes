"use client";

import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";
import { availableResidences } from "@/lib/residences";

export function VisitForm() {
  const residenceSlug = useSearchParams().get("residence");
  const chosenResidence = availableResidences.find(({ slug }) => slug === residenceSlug) ?? availableResidences[0];
  const residence = chosenResidence?.name ?? "";

  function openEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name")).trim();
    const property = String(fields.get("residence")).trim();
    const note = String(fields.get("note")).trim();
    const message = [
      "Hello Dhanyashree Homes, I’d like to arrange a site visit.",
      "Name: " + name,
      property && "Residence: " + property,
      note && "Message: " + note,
    ].filter(Boolean).join("\n");

    window.location.assign(whatsappLink(message));
  }

  return (
    <form className="visit-form" key={residence} onSubmit={openEnquiry} data-enter>
      <div className="form-field">
        <label htmlFor="visit-name">Your name</label>
        <input id="visit-name" name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} placeholder="Full name" />
      </div>
      <div className="form-field">
        <label htmlFor="visit-residence">Residence</label>
        <div className="select-field">
          <select id="visit-residence" name="residence" defaultValue={residence}>
            <option value="">I’m still deciding</option>
            {availableResidences.map(({ slug, name }) => <option key={slug} value={name}>{name}</option>)}
          </select>
          <ChevronDown size={17} aria-hidden="true" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="visit-note">Preferred date or questions <span>(optional)</span></label>
        <textarea id="visit-note" name="note" rows={3} maxLength={500} placeholder="Let us know what works for you" />
      </div>
      <button className="button button-olive form-submit" type="submit">
        <MessageCircle size={18} aria-hidden="true" /> Continue to WhatsApp
      </button>
      <p className="form-note">Review and send your message in WhatsApp.</p>
    </form>
  );
}
