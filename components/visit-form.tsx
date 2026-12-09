"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, MessageCircle } from "lucide-react";
import { contact, whatsappLink } from "@/lib/contact";
import { availableResidences, constructionResidences } from "@/lib/residences";

const activeResidences = [...availableResidences, ...constructionResidences];
const defaultResidence = availableResidences[0]?.slug ?? "";

const visitPreferences = ["Morning", "Afternoon", "Weekend", "Floor plans and pricing"];
const projectTopics = ["Floor plans", "Pricing", "Construction updates"];

function ResidenceFromQuery({ onChange }: { onChange: (slug: string) => void }) {
  const residenceSlug = useSearchParams().get("residence");
  const requested = activeResidences.find(({ slug }) => slug === residenceSlug)?.slug ?? defaultResidence;

  useEffect(() => onChange(requested), [onChange, requested]);

  return null;
}

export function VisitForm() {
  const [requested, setRequested] = useState<string | null>(null);
  const initialResidence = requested ?? defaultResidence;

  return (
    <>
      <Suspense fallback={null}>
        <ResidenceFromQuery onChange={setRequested} />
      </Suspense>
      <VisitEnquiry key={initialResidence} initialResidence={initialResidence} ready={requested !== null} />
    </>
  );
}

function VisitEnquiry({ initialResidence, ready }: { initialResidence: string; ready: boolean }) {

  const [name, setName] = useState("");
  const [selectedResidence, setSelectedResidence] = useState(initialResidence);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const residence = activeResidences.find(({ slug }) => slug === selectedResidence);
  const construction = residence?.status === "Under construction";
  const options = construction ? projectTopics : visitPreferences;

  function toggleChip(chip: string) {
    setSelectedChips((current) =>
      current.includes(chip) ? current.filter((item) => item !== chip) : [...current, chip],
    );
  }

  function buildMessage() {
    const trimmedName = name.trim();
    const preferences = options.filter((option) => selectedChips.includes(option)).join(", ");
    const trimmedNote = note.trim();

    return [
      construction
        ? "Hello Dhanyashree Homes, I’d like to enquire about this project."
        : "Hello Dhanyashree Homes, I’d like to arrange a site visit.",
      trimmedName && "Name: " + trimmedName,
      residence && "Residence: " + residence.name,
      preferences && (construction ? "Topics: " : "Preferences: ") + preferences,
      trimmedNote && "Message: " + trimmedNote,
    ].filter(Boolean).join("\n");
  }

  function openEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(whatsappLink(buildMessage()));
  }

  const previewMessage = buildMessage();

  return (
    <form className="visit-form" aria-labelledby="visit-form-title" onSubmit={openEnquiry}>
      <h2 id="visit-form-title">{construction ? "Your project enquiry" : "Your visit details"}</h2>
      <div className="form-field">
        <label htmlFor="visit-name">Your name</label>
        <input
          id="visit-name"
          name="name"
          autoComplete="name"
          required
          title="Enter your name."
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
            aria-describedby={residence ? "visit-residence-status" : undefined}
            value={selectedResidence}
            onChange={(event) => setSelectedResidence(event.target.value)}
          >
            <option value="">I’m still deciding</option>
            {activeResidences.map(({ slug, name: projectName }) => (
              <option key={slug} value={slug}>
                {projectName}
              </option>
            ))}
          </select>
          <ChevronDown size={17} aria-hidden="true" />
        </div>
        {residence && <p className="form-field-hint" id="visit-residence-status">{residence.status}</p>}
      </div>
      <fieldset className="form-field">
        <legend>{construction ? "Topics" : "Viewing preferences"} <span>(optional)</span></legend>
        <div className="visit-chips">
          {options.map((chip) => (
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
      </fieldset>
      <div className="form-field">
        <label htmlFor="visit-note">{construction ? "Questions" : "Preferred date or questions"} <span>(optional)</span></label>
        <textarea
          id="visit-note"
          name="note"
          rows={3}
          maxLength={500}
          placeholder={construction ? "Ask about a layout or configuration" : "Share a preferred day, flat number or question"}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>
      <details className="visit-preview">
        <summary>Preview WhatsApp message</summary>
        <pre>{previewMessage}</pre>
      </details>
      <button className="button button-olive form-submit" type="submit" disabled={!ready}>
        <MessageCircle size={18} aria-hidden="true" /> Continue to WhatsApp
      </button>
      <p className="form-note">WhatsApp opens with your draft. Review and send it there when you’re ready.</p>
      <noscript><p className="form-note">To enquire by phone, <a href={contact.phoneLink}>call {contact.phone}</a>.</p></noscript>
    </form>
  );
}
