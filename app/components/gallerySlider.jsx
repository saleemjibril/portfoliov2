import Image from "next/image";

export default function GallerySlider({ images, alt }) {
  // Track holds two identical groups; the animation shifts by -50% for a seamless loop.
  const duration = Math.max(images.length * 7, 25);

  const group = (hidden) => (
    <div className="gallery-slider__group" aria-hidden={hidden || undefined}>
      {images.map((src, index) => (
        <div className="gallery-slider__slide" key={`${src}-${index}`}>
          <Image
            src={src}
            alt={hidden ? "" : `${alt} — screen ${index + 1}`}
            width={1200}
            height={800}
            sizes="600px"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="gallery-slider">
      <div
        className="gallery-slider__track"
        style={{ animationDuration: `${duration}s` }}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
