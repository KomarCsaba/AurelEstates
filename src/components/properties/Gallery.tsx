"use client";
import { useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import { Images, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Locale, pick } from "@/lib/locale";
export default function Gallery({
  photos,
  title,
  lang,
}: {
  photos: string[];
  title: string;
  lang: Locale;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const [current, setCurrent] = useState(0);
  function move(by: number) {
    setCurrent((i) => (i + by + photos.length) % photos.length);
  }
  function open(i: number) {
    setCurrent(i);
    dialog.current?.showModal();
  }
  return (
    <>
      <div className="gallery">
        {photos.slice(0, 3).map((src, i) => (
          <button
            onClick={() => open(i)}
            key={i}
            aria-label={
              pick(lang, "Kép megnyitása", "Open photo") + " " + (i + 1)
            }
          >
            <Photo src={src} priority={i === 0} alt={title + " · " + (i + 1)} />
            {i === 0 && (
              <span>
                <Images size={17} />
                {pick(lang, "Galéria", "Gallery")} · {photos.length}
              </span>
            )}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={pick(lang, "Képgaléria", "Photo gallery")}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div
          className="lightbox-body"
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - start.current;
            if (Math.abs(d) > 40) move(d > 0 ? -1 : 1);
          }}
        >
          <Photo
            src={photos[current]}
            alt={title + " · " + (current + 1)}
            sizes="100vw"
          />
          <button
            className="close"
            aria-label={pick(lang, "Bezárás", "Close")}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <button
            className="prev"
            aria-label={pick(lang, "Előző kép", "Previous photo")}
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="next"
            aria-label={pick(lang, "Következő kép", "Next photo")}
            onClick={() => move(1)}
          >
            <ChevronRight />
          </button>
          <output>
            {current + 1} / {photos.length}
          </output>
        </div>
      </dialog>
    </>
  );
}
