import Image from "next/image";
import { ArrowLeft, ArrowRight, Images, X } from "lucide-react";
import { useRef, useState } from "react";
import { cottageImages, poolImages } from "@/content/gallery";
import { Container } from "./Container";

const exterior = {
  src: "/photos/cottages/c12.webp",
  alt: "A Blue Waters cottage with a covered verandah and picnic table",
};
const photos = [
  exterior,
  poolImages[3],
  poolImages[0],
  cottageImages[0],
  cottageImages[1],
  ...cottageImages.slice(2),
  poolImages[1],
  poolImages[2],
  { ...poolImages[4], alt: "Laundry facilities by the pool" },
];
const strip = [3, 4, 0, 1, 2];
const rotations = ["rotate-2", "-rotate-2", "rotate-2", "-rotate-2", "rotate-2"];

export function Photos() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function move(step: number) {
    setIndex((i) => (i + step + photos.length) % photos.length);
  }

  return (
    <section aria-label="Photo gallery" className="mt-8 sm:mt-12">
      <div className="-my-4 flex justify-center gap-4 overflow-hidden py-4 sm:gap-7">
        {strip.map((i, position) => (
          <button
            key={i}
            onClick={() => open(i)}
            aria-label={`Enlarge photo of ${photos[i].alt}`}
            className={`relative aspect-9/10 w-[47vw] max-w-80 flex-none overflow-hidden rounded-2xl bg-zinc-100 transition-transform hover:rotate-0 focus-visible:rotate-0 sm:w-[max(17rem,20.5vw)] ${rotations[position]}`}
          >
            <Image
              src={photos[i].src}
              alt={photos[i].alt}
              sizes="(max-width: 639px) 47vw, 320px"
              fill
              loading="eager"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </button>
        ))}
      </div>
      <Container className="mt-6">
        <div className="flex justify-center">
          <button
            onClick={() => open(0)}
            className="spot-pill inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium hover:text-[var(--link)]"
          >
            <Images size={16} /> View all {photos.length} photos
          </button>
        </div>
      </Container>
      <dialog
        ref={dialog}
        aria-label="Cottage and pool photos"
        className="fixed inset-0 m-auto w-[min(94vw,1050px)] max-w-none bg-transparent text-white outline-none backdrop:bg-slate-950/95"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const delta = touchStart.current - e.changedTouches[0].clientX;
          if (Math.abs(delta) > 50) move(Math.sign(delta));
          touchStart.current = null;
        }}
      >
        <div className="flex items-center justify-between pb-2 text-sm">
          <span>
            {index + 1} / {photos.length}
          </span>
          <button
            className="spot-control"
            onClick={() => dialog.current?.close()}
            aria-label="Close gallery"
          >
            <X />
          </button>
        </div>
        <div className="relative h-[min(66dvh,740px)]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1100px) 94vw, 1050px"
            className="object-contain"
          />
        </div>
        <div className="flex items-center justify-between gap-3 pt-3 text-center text-sm">
          <button className="spot-control" onClick={() => move(-1)} aria-label="Previous photo">
            <ArrowLeft />
          </button>
          <p aria-live="polite">{photo.alt}</p>
          <button className="spot-control" onClick={() => move(1)} aria-label="Next photo">
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
