import Image from "next/image";
import type { SitePhoto } from "@/lib/photos";

export function PhotoFrame({
  photo,
  className = "",
  sizes = "(max-width: 800px) 100vw, 50vw",
  motion,
}: {
  photo: SitePhoto;
  className?: string;
  sizes?: string;
  motion?: "arrive" | "reveal";
}) {
  return (
    <figure
      className={className ? "photo-frame " + className : "photo-frame"}
      data-arrive={motion === "arrive" || undefined}
      data-reveal={motion === "reveal" || undefined}
    >
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} />
      <figcaption className="photo-caption">{photo.caption}</figcaption>
    </figure>
  );
}
