"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const pendingReveal = "[data-reveal-pending]";

export function MotionStage({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    function reveal(element: Element) {
      element.removeAttribute("data-reveal-pending");
      observer?.unobserve(element);
    }

    function reset() {
      observer?.disconnect();
      stage?.querySelectorAll(pendingReveal).forEach(reveal);
    }

    function configure() {
      reset();
      if (preference.matches || !stage) return;

      if (!("IntersectionObserver" in window)) return;

      const belowFold = Array.from(stage.querySelectorAll("[data-reveal]")).filter(
        (element) => element.getBoundingClientRect().top > window.innerHeight + 24,
      );

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              reveal(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px 48px 0px", threshold: 0.01 },
      );

      for (const element of belowFold) {
        element.setAttribute("data-reveal-pending", "");
        observer.observe(element);
      }
    }

    function revealFocused(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest(pendingReveal);
      if (element) reveal(element);
    }

    configure();
    preference.addEventListener("change", configure);
    stage.addEventListener("focusin", revealFocused);

    return () => {
      reset();
      preference.removeEventListener("change", configure);
      stage.removeEventListener("focusin", revealFocused);
    };
  }, [pathname]);

  return <div ref={stageRef}>{children}</div>;
}
