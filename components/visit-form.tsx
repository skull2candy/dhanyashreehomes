"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";
import { availableResidences, constructionResidences } from "@/lib/residences";

const activeResidences = [...availableResidences, ...constructionResidences];

const preferenceChips = [
  "Morning (10am–1pm)",
  "Afternoon (1pm–4pm)",
  "Weekend visit",
  "Floor plan & pricing",
] as const;

export function VisitForm() {
  const residenceSlug = useSearchParams().get("residence");
  const chosenResidence = activeResidences.find(({ slug }) => slug === residenceSlug) ?? availableResidences[0];
  const defaultResidence = chosenResidence?.name ?? "";

  const [name, setName] = useState("");
  const [selectedResidence, setSelectedResidence] = useState(defaultResidence);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [note, setNote] = useState("");

  function toggleChip(chip: string) {
    setSelectedChips((current) =>
      current.includes(chip) ? current.filter((item) => item !== chip) : [...current, chip],
    );
  }

  function buildMessage() {
    const trimmedName = name.trim();
    const trimmedResidence = selectedResidence.trim();
    const preferences = selectedChips.join(", ");
    const trimmedNote = note.trim();

    return [
      "Hello Dhanyashree Homes, I’d like to arrange a site visit.",
      trimmedName && "Name: " + trimmedName,
      trimmedResidence && "Residence: " + trimmedResidence,
      preferences && "Preferences: " + preferences,
      trimmedNote && "Message: " + trimmedNote,
    ].filter(Boolean).join("\n");
  }

  function openEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(whatsappLink(buildMessage()));
  }

  const previewMessage = buildMessage();

  return (
    <form className="visit-form" key={defaultResidence} onSubmit={openEnquiry} data-enter>
      <div className="form-field">
        <label htmlFor="visit-name">Your name</label>
        <input
          id="visit-name"
          name="name"
          autoComplete="name"
          required
          pattern=".*\S.*"
          maxLength={80}
          placeholder="Full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="visit-residence">Residence</label>
        <div className="select-field">
          <select
            id="visit-residence"
            name="residence"
            value={selectedResidence}
            onChange={(event) => setSelectedResidence(event.target.value)}
          >
            <option value="">I’m still deciding</option>
            {activeResidences.map(({ slug, name: projectName, status }) => (
              <option key={slug} value={projectName}>
                {projectName} ({status})
              </option>
            ))}
          </select>
          <ChevronDown size={17} aria-hidden="true" />
        </div>
      </div>
      <div className="form-field">
        <label>Quick preferences <span>(optional)</span></label>
        <div className="visit-chips" role="group" aria-label="Visit timing and topic preferences">
          {preferenceChips.map((chip) => (
            <button
              type="button"
              key={chip}
              className="visit-chip"
              aria-pressed={selectedChips.includes(chip)}
              onClick={() => toggleChip(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="visit-note">Preferred date or questions <span>(optional)</span></label>
        <textarea
          id="visit-note"
          name="note"
          rows={3}
          maxLength={500}
          placeholder="Share a preferred day, flat number, or questions"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>
      <div className="visit-preview" aria-live="polite">
        <p className="visit-preview-title">WhatsApp message draft</p>
        <pre>{previewMessage}</pre>
      </div>
      <button className="button button-olive form-submit" type="submit">
        <MessageCircle size={18} aria-hidden="true" /> Continue to WhatsApp
      </button>
      <p className="form-note">Nothing is stored on this site. You can review and edit the draft inside WhatsApp before sending.</p>
    </form>
  );
}
