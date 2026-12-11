"use client";

import Lightbox, { type GenericSlide } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import type { TechEvent } from "@/content/types";

// Diapositive YouTube : un iframe youtube-nocookie, chargé seulement à l'ouverture de la galerie.
interface YoutubeSlide extends GenericSlide {
  type: "youtube";
  youtubeId: string;
  title: string;
}

declare module "yet-another-react-lightbox" {
  interface SlideTypes {
    youtube: YoutubeSlide;
  }
}

const lightboxLabels = {
  Previous: "Élément précédent",
  Next: "Élément suivant",
  Close: "Fermer",
  Slide: "élément",
  Carousel: "carrousel",
  Lightbox: "Galerie",
  "Photo gallery": "Galerie",
  "{index} of {total}": "{index} sur {total}",
};

// Chargé à la première ouverture (voir event-gallery.tsx) : la librairie et son CSS
// ne pèsent pas sur le chargement initial.
export default function EventLightbox({
  open,
  close,
  event,
}: {
  open: boolean;
  close: () => void;
  event: Pick<TechEvent, "photos" | "video"> | null;
}) {
  const slides = [
    ...(event?.photos ?? []),
    ...(event?.video
      ? [{ type: "youtube" as const, youtubeId: event.video.youtubeId, title: event.video.title }]
      : []),
  ];
  return (
    <Lightbox
      open={open}
      close={close}
      slides={slides}
      labels={lightboxLabels}
      render={{
        // La galerie prépare aussi les diapositives voisines : le lecteur n'est monté que sur la
        // diapositive affichée (offset 0). La vidéo démarre donc à l'arrivée et s'arrête au départ.
        slide: ({ slide, offset }) =>
          slide.type === "youtube" ? (
            offset === 0 ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${slide.youtubeId}?autoplay=1`}
                title={slide.title}
                allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full max-w-[960px] border-0"
              />
            ) : (
              <div aria-hidden="true" className="aspect-video w-full max-w-[960px] bg-black" />
            )
          ) : undefined,
      }}
    />
  );
}
