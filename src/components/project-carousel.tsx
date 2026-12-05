import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

type Project = {
  title: string;
  year: string;
  summary: string;
  scope: string;
  tags: string[];
  image: string;
  alt: string;
  link?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

/* Bagian Karya bergaya arsip editorial: kartu kertas putih yang digeser
   horizontal di atas latar cokelat gelap. Kartu aktif berada di tengah layar,
   kartu tetangga hanya terlihat ujungnya — seperti deck yang dibalik satu per
   satu. Pergeseran memakai scroll-snap bawaan browser (tanpa dependensi), dan
   slide aktif dihitung dari kartu yang paling dekat dengan titik tengah track. */
export function ProjectCarousel({ projects }: { projects: [Project, ...Project[]] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [active, setActive] = useState(0);

  /* Geser track sampai slide `index` tepat di tengah viewport track. */
  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    if (!track || !slide) return;

    const target = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollTo({ left: target, behavior: reduced ? "auto" : "smooth" });
  }, []);

  const go = (index: number) => {
    scrollToSlide(Math.max(0, Math.min(projects.length - 1, index)));
  };

  /* Slide aktif = slide yang paling dekat dengan tengah track. Dihitung pada
     scroll dan resize memakai rAF supaya tidak menghitung berlebihan. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const slides = slideRefs.current.filter((slide): slide is HTMLElement => Boolean(slide));
      if (slides.length === 0) return;

      const center = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = index;
        }
      });

      setActive(nearest);
    };

    update();

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Navigasi keyboard: panah kiri/kanan untuk pindah karya, Home/End untuk
     lompat ke awal/akhir. */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(active - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(projects.length - 1);
    }
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Karya pilihan"
      onKeyDown={onKeyDown}
    >
      {/* Pengumuman untuk pembaca layar saat karya berganti. */}
      <p aria-live="polite" className="sr-only">
        Karya {pad(active + 1)} dari {pad(projects.length)}: {projects[active]?.title}
      </p>

      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Geser untuk melihat karya satu per satu"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 motion-reduce:scroll-auto [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <article
            key={project.title}
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${projects.length}: ${project.title}`}
            className="w-[92%] shrink-0 snap-center sm:w-[84%] lg:w-[78%]"
          >
            {/* Kartu kertas: teks di kiri, foto penuh di kanan. */}
            <div className="grid overflow-hidden rounded-[0.6rem] bg-background text-foreground shadow-[0_36px_70px_-42px_oklch(0.31_0.045_44_/_0.4)] ring-1 ring-leather-deep/12 md:min-h-[24rem] md:grid-cols-12 lg:min-h-[25rem]">
              <div className="order-2 flex flex-col px-6 py-6 md:order-1 md:col-span-5 md:px-8 md:py-8">
                {/* Kepala kartu: nomor arsip dan tahun. */}
                <div className="flex items-center justify-between gap-3 text-[0.625rem] uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="inline-flex items-baseline gap-2">
                    <span className="font-display text-sm tabular-nums text-clay">
                      {pad(index + 1)}
                    </span>
                    Karya
                  </span>
                  <span className="tabular-nums">{project.year}</span>
                </div>

                <h3 className="mt-5 text-[1.6rem] font-semibold uppercase leading-[1.02] tracking-[-0.02em] md:mt-7 md:text-[2.4rem]">
                  {project.title}
                </h3>
                <p className="mt-2 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-leather md:mt-3">
                  {project.scope}
                </p>

                {/* Ringkasan dibatasi tingginya supaya kartu rapi dan sejajar;
                    sisa teks memudar dan tetap terbaca lewat tautan "Lihat". */}
                <p className="mt-4 line-clamp-6 whitespace-pre-line text-[0.875rem] leading-relaxed text-muted-foreground [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] md:mt-5 md:text-[0.9375rem]">
                  {project.summary}
                </p>

                {/* Kaki kartu: tag berjajar dengan garis pembatas, lalu tautan. */}
                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-border pt-4">
                    <ul className="flex flex-wrap items-center text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {project.tags.map((tag, tagIndex) => (
                        <li
                          key={tag}
                          className={tagIndex === 0 ? "pr-3" : "border-l border-border px-3"}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-draw inline-flex items-center gap-1.5 pb-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:text-leather"
                      >
                        Lihat project
                        <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={2} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <figure className="order-1 md:order-2 md:col-span-7 md:h-full">
                <div className="group relative h-full overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={1400}
                    height={1050}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="aspect-[16/10] h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02] motion-reduce:transition-none md:aspect-auto"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-leather-deep/10"
                  />
                </div>
              </figure>
            </div>
          </article>
        ))}
      </div>

      {/* Kontrol: penghitung, titik navigasi, dan panah sebelumnya/berikutnya. */}
      <div className="mt-7 flex items-center justify-between gap-6 md:mt-9">
        <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
          {pad(active + 1)} / {pad(projects.length)}
        </p>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center gap-2">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => go(index)}
                aria-label={`Ke karya ${index + 1}: ${project.title}`}
                aria-current={index === active ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
                  index === active ? "w-7 bg-clay" : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Karya sebelumnya"
              className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
            >
              <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === projects.length - 1}
              aria-label="Karya berikutnya"
              className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
            >
              <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
