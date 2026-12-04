import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaImage } from "react-icons/fa";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./ImageCarousel.module.css";

type ImageCarouselProps = {
  images: string[];
  // projektets titel, används i alt-texter
  title: string;
};

// reservyta när bild saknas eller inte går att ladda
function Fallback() {
  const { t } = useLanguage();
  return (
    <div className={styles.fallback} role="img" aria-label={t.carousel.noImage}>
      <FaImage className={styles.fallbackIcon} />
    </div>
  );
}

// en bild, eller reservytan om bilden inte går att ladda
function Slide(props: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Fallback />;
  return (
    <img
      className={styles.image}
      src={props.src}
      alt={props.alt}
      width={300}
      height={300}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function ImageCarousel(props: ImageCarouselProps) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = props.images.length;

  if (count === 0) {
    return (
      <div className={styles.carousel}>
        <Fallback />
      </div>
    );
  }

  if (count === 1) {
    return (
      <div className={styles.carousel}>
        <Slide src={props.images[0]} alt={t.projectImageAlt(props.title)} />
      </div>
    );
  }

  // bläddrar till bild nr i (runt: efter sista kommer första)
  function goTo(i: number) {
    const track = trackRef.current;
    if (!track) return;
    const index = (i + count) % count;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  }

  // vilken bild som syns räknas ut från scrollpositionen, så att det stämmer även vid swipe
  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.carousel.label(props.title)}
    >
      <div className={styles.track} ref={trackRef} onScroll={onScroll}>
        {props.images.map((src, i) => (
          <div key={src} className={styles.slide}>
            <Slide
              src={src}
              alt={`${t.projectImageAlt(props.title)} (${i + 1}/${count})`}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`${styles.arrow} ${styles.prev}`}
        aria-label={t.carousel.previous}
        onClick={() => goTo(active - 1)}
      >
        <FaChevronLeft />
      </button>
      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        aria-label={t.carousel.next}
        onClick={() => goTo(active + 1)}
      >
        <FaChevronRight />
      </button>

      <div className={styles.dots}>
        {props.images.map((src, i) => (
          <button
            key={src}
            type="button"
            className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
            aria-label={t.carousel.goTo(i + 1)}
            aria-current={i === active}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
