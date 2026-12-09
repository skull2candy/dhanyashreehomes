"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { contact } from "@/lib/contact";
import { findResidence, residenceBookingPath } from "@/lib/residences";

const navigation = [
  { href: "/residences/", label: "Residences" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const residenceSlug = pathname.match(/^\/residences\/([^/]+)$/)?.[1];
  const residence = residenceSlug ? findResidence(residenceSlug) : undefined;
  const soldOut = residence?.status === "Sold out";
  const underConstruction = residence?.status === "Under construction";
  const bookingHref = residence ? residenceBookingPath(residence.slug) : "/book-a-visit/";
  const headerAction = soldOut
    ? { href: "/residences/#available", label: "Available homes" }
    : underConstruction
      ? { href: contact.phoneLink, label: "Call for price" }
      : { href: bookingHref, label: "Book a visit" };
  const isPhoneAction = headerAction.href.startsWith("tel:");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [menuOpen]);

  function closeOnEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      ref={headerRef}
      onKeyDown={closeOnEscape}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <div className="frame header-inner">
        <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <Image src="/images/logo.jpeg" alt="" width={342} height={341} />
          </span>
          <span className="brand-name">Dhanyashree <span>Homes</span></span>
        </Link>
        <button
          ref={menuButton}
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="menu-icons" aria-hidden="true">
            <Menu className="menu-open-icon" size={24} />
            <X className="menu-close-icon" size={24} />
          </span>
        </button>
        <nav id="primary-navigation" className="primary-navigation" data-open={menuOpen} aria-label="Primary">
          {navigation.map(({ href, label }) => {
            const sectionRoot = href.slice(0, -1);
            const isCurrent = pathname === sectionRoot;
            const isSection = pathname === sectionRoot || pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                data-section-active={isSection}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          {isPhoneAction ? (
            <a
              className="button button-brown header-visit"
              href={headerAction.href}
              onClick={() => setMenuOpen(false)}
            >
              {headerAction.label}
            </a>
          ) : (
            <Link
              className="button button-brown header-visit"
              href={headerAction.href}
              aria-current={pathname === "/book-a-visit" ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {headerAction.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
