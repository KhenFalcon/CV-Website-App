import { useRef } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import type { GalleryItem, ImageGalleryRef } from "react-image-gallery";

export default function Gallery({ images }: { images: GalleryItem[] }) {
  const galleryRef = useRef<ImageGalleryRef>(null);

  return (
    <ImageGallery
      ref={galleryRef}
      items={images}
      autoPlay={true}
      slideInterval={5000}
      onSlide={(index) => console.log("Slid to", index)}
    />
  );
}
