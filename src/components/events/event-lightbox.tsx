"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const lightboxLabels = {
  Previous: "Photo précédente",
  Next: "Photo suivante",
  Close: "Fermer",
  Slide: "photo",
  Carousel: "carrousel",
  Lightbox: "Galerie photo",
  "Photo gallery": "Galerie photo",
  "{index} of {total}": "{index} sur {total}",
};

// Chargé à la première ouverture (voir event-gallery.tsx) : la librairie et son CSS
// ne pèsent pas sur le chargement initial.
export default function EventLightbox({
  open,
  close,
  slides,
}: {
  open: boolean;
  close: () => void;
  slides: { src: string; alt: string }[];
}) {
  return <Lightbox open={open} close={close} slides={slides} labels={lightboxLabels} />;
}
