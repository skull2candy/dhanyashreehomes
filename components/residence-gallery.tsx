"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { ResidencePhoto } from "@/lib/residences";

function GalleryControls({
  selected,
  total,
  title,
  move,
}: {
  selected: number;
  total: number;
  title: string;
  move: (offset: number) => void;
}) {
  return (
    <div className="gallery-controls">
      <p className="gallery-position" aria-live="polite" aria-atomic="true">
        <span>{title}</span>
        <span className="gallery-count">{selected + 1} of {total}</span>
      </p>
      {total > 1 && (
        <div className="gallery-buttons" role="group" aria-label="Change photo">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photo">
            <ChevronLeft size={16} aria-hidden="true" /> Previous
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next photo">
            Next <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ResidenceGallery({
  name,
  photos,
}: {
  name: string;
  photos: readonly [ResidencePhoto, ...ResidencePhoto[]];
}) {
  const [selected, setSelected] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const current = photos[selected];

  useEffect(() => {
    const strip = thumbnails.current;
    const active = strip?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!strip || !active) return;

    const left = active.offsetLeft - 4;
    const right = left + active.offsetWidth + 8;
    if (left < strip.scrollLeft || right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = left - (strip.clientWidth - active.offsetWidth) / 2;
    }
  }, [selected]);

  function move(offset: number) {
    setSelected((index) => (index + offset + photos.length) % photos.length);
  }

  function handleArrow(event: KeyboardEvent<HTMLElement>) {
    if (photos.length < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function showViewer() {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    setViewerOpen(true);
  }

  function closeViewer() {
    setViewerOpen(false);
    expand.current?.focus({ preventScroll: true });
  }

  function beginSwipe(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    if (event.target instanceof Element && event.target.closest("button")) return;

    swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function finishSwipe(event: PointerEvent<HTMLElement>) {
    const start = swipeStart.current;
    if (!start || start.id !== event.pointerId) return;
    swipeStart.current = null;

    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (Math.abs(horizontal) >= 48 && Math.abs(horizontal) > Math.abs(vertical) * 1.3) {
      move(horizontal < 0 ? 1 : -1);
    }
  }

  const swipeEvents = {
    onPointerDown: beginSwipe,
    onPointerUp: finishSwipe,
    onPointerCancel: () => { swipeStart.current = null; },
  };

  return (
    <div className="residence-gallery" role="region" aria-label={name + " photo gallery"} id="gallery" tabIndex={-1} onKeyDown={handleArrow}>
      <figure className="gallery-stage" {...swipeEvents}>
        <Image className="gallery-slide" key={current.src} src={current.src} alt={current.alt} fill loading="eager" />
        <button className="gallery-expand" ref={expand} type="button" onClick={showViewer} aria-label="Enlarge photo">
          <Maximize2 size={16} aria-hidden="true" />
          Enlarge
        </button>
        <figcaption className="photo-caption">{current.caption}</figcaption>
      </figure>

      <GalleryControls selected={selected} total={photos.length} title={current.title} move={move} />

      {photos.length > 1 && (
        <div className="gallery-thumbnails" ref={thumbnails} role="group" aria-label="Choose a photo">
          {photos.map((photo, index) => (
            <button type="button" key={photo.src} aria-label={photo.title} title={photo.title} aria-pressed={index === selected} onClick={() => setSelected(index)}>
              <Image src={photo.thumbnail} alt="" fill />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        className="gallery-dialog"
        aria-label={name + " full-size photo viewer"}
        onClose={closeViewer}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="gallery-dialog-content">
          <div className="gallery-dialog-header">
            <p>{name}</p>
            <button type="button" className="gallery-close" onClick={() => dialog.current?.close()}>
              <X size={19} aria-hidden="true" />
              Close
            </button>
          </div>
          <figure className="gallery-dialog-photo">
            <div className="gallery-dialog-image" {...swipeEvents}>
              {viewerOpen && <Image key={current.src} src={current.src} alt={current.alt} fill loading="eager" />}
            </div>
            <figcaption>{current.caption}</figcaption>
          </figure>
          <GalleryControls selected={selected} total={photos.length} title={current.title} move={move} />
        </div>
      </dialog>
    </div>
  );
}
