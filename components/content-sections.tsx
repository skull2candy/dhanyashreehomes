import Link from "next/link";
import type { ReactNode } from "react";
import type { SitePhoto } from "@/lib/photos";
import { PhotoFrame } from "./photo-frame";

type Action = { href: string; label: string };

export type Detail = {
  title: string;
  description: string;
  action?: Action;
  photo?: SitePhoto;
};

export type Question = { question: string; answer: string };

function ActionLink({ href, label, className }: Action & { className: string }) {
  if (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return <a className={className} href={href}>{label}</a>;
  }
  return <Link className={className} href={href}>{label}</Link>;
}

export function ContentSection({
  id,
  title,
  intro,
  tone = "ivory",
  children,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "ivory" | "cream" | "olive";
  children: ReactNode;
}) {
  return (
    <section className="content-section" data-tone={tone} aria-labelledby={id}>
      <div className="frame">
        <header className="content-heading" data-reveal>
          <h2 id={id} tabIndex={-1}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function DetailGrid({ items }: { items: readonly Detail[] }) {
  return (
    <ul className="detail-grid">
      {items.map(({ title, description, action, photo }) => (
        <li key={title} data-reveal>
          {photo && <PhotoFrame photo={photo} className="detail-photo" sizes="(max-width: 650px) 100vw, 33vw" />}
          <h3>{title}</h3>
          <p>{description}</p>
          {action && <ActionLink className="text-link" href={action.href} label={action.label} />}
        </li>
      ))}
    </ul>
  );
}

export function FaqSection({ title, questions }: { title: ReactNode; questions: readonly Question[] }) {
  return (
    <ContentSection id="questions" title={title}>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details key={question} data-reveal>
            <summary>{question}<span className="faq-toggle" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </ContentSection>
  );
}

export function PageAction({
  title,
  description,
  primary,
  secondary,
}: {
  title: ReactNode;
  description: string;
  primary: Action;
  secondary?: Action;
}) {
  return (
    <section className="page-action" aria-labelledby="next-step">
      <div className="frame page-action-inner">
        <div data-reveal>
          <h2 id="next-step">{title}</h2>
          <p>{description}</p>
        </div>
        <div className="page-action-links" data-reveal>
          <ActionLink className="button button-cream" href={primary.href} label={primary.label} />
          {secondary && <ActionLink className="text-link" href={secondary.href} label={secondary.label} />}
        </div>
      </div>
    </section>
  );
}
