"use client";

import Image from "next/image";
import { Download, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { FloorPlan } from "@/lib/residences";

export function FloorPlanActions({ name, plan }: { name: string; plan: FloorPlan }) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawing = useRef<HTMLDivElement>(null);
  const center = useRef<{ x: number; y: number } | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useLayoutEffect(() => {
    const viewport = drawing.current;
    const position = center.current;
    if (!viewport || !position) return;

    viewport.scrollTo({
      left: position.x * viewport.scrollWidth - viewport.clientWidth / 2,
      top: position.y * viewport.scrollHeight - viewport.clientHeight / 2,
      behavior: "instant",
    });
    center.current = null;
  }, [zoomed]);

  function toggleZoom() {
    const viewport = drawing.current;
    if (!viewport) return;

    center.current = {
      x: (viewport.scrollLeft + viewport.clientWidth / 2) / viewport.scrollWidth,
      y: (viewport.scrollTop + viewport.clientHeight / 2) / viewport.scrollHeight,
    };
    setZoomed((value) => !value);
  }

  function closeViewer() {
    setZoomed(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div className="inventory-actions">
      <button
        className="button button-brown"
        type="button"
        ref={trigger}
        aria-describedby={plan.id}
        onClick={() => dialog.current?.showModal()}
      >
        Enlarge floor plan <Maximize2 size={17} aria-hidden="true" />
      </button>
      <a className="text-link" href={plan.download.href} download>
        <Download size={16} aria-hidden="true" /> {plan.download.label}
      </a>

      <dialog
        className="gallery-dialog floor-plan-dialog"
        aria-labelledby={titleId}
        ref={dialog}
        onClose={closeViewer}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="gallery-dialog-content">
          <div className="gallery-dialog-header">
            <p id={titleId}>{name} · {plan.heading}</p>
            <div className="gallery-buttons">
              <button type="button" onClick={toggleZoom}>
                {zoomed ? (
                  <>
                    <ZoomOut size={16} aria-hidden="true" /> Fit to width
                  </>
                ) : (
                  <>
                    <ZoomIn size={16} aria-hidden="true" /> Zoom in
                  </>
                )}
              </button>
              <button type="button" className="gallery-close" onClick={() => dialog.current?.close()}>
                <X size={19} aria-hidden="true" /> Close
              </button>
            </div>
          </div>
          <div ref={drawing} className="floor-plan-scroll" role="region" aria-label="Floor plan drawing" tabIndex={0} data-zoomed={zoomed}>
            <Image src={plan.preview} width={plan.width} height={plan.height} alt={plan.alt} />
          </div>
        </div>
      </dialog>
    </div>
  );
}
