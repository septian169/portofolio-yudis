import { ArrowUpRight, MoveVertical } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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

/* Bagian Karya bergaya tumpukan: tiap project mengambil satu layar dan menempel
   di bawah header, lalu project berikutnya naik menutupinya saat halaman
   di-scroll. Jadi terasa "satu project selesai, project berikutnya muncul".

   Semua kartu adalah saudara di dalam satu wadah dan sama-sama `sticky`, dengan
   z-index naik per kartu supaya yang terbaru selalu menutupi yang lama. Tinggi
   tiap panggung dikurangi tinggi header (diukur di sini) agar kartu tidak
   pernah tersembunyi di balik navbar yang juga sticky. */
export function ProjectStack({ projects }: { projects: [Project, ...Project[]] }) {
  const stageRefs = useRef<Array<HTMLElement | null>>([]);
  const [active, setActive] = useState(0);

  /* Header situs ikut sticky, jadi tingginya dipakai sebagai jarak aman kartu.
     Diukur ulang saat layar berubah karena navbar bisa membungkus jadi 2 baris. */
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (!header) return;

    const apply = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${Math.round(header.getBoundingClientRect().height)}px`,
      );
    };

    apply();

    const observer = new ResizeObserver(apply);
    observer.observe(header);

    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-header-h");
    };
  }, []);

  /* Nomor project yang sedang menutupi layar: dipakai penanda progres dan untuk
     meredupkan kartu yang sudah tertimbun. */
  useEffect(() => {
    const stages = stageRefs.current.filter((stage): stage is HTMLElement => Boolean(stage));
    if (stages.length === 0) return;

    const update = () => {
      const header = document.querySelector<HTMLElement>("[data-site-header]");
      const headerBottom = (header?.getBoundingClientRect().height ?? 0) + 8;
      let current = 0;

      stages.forEach((stage, index) => {
        if (stage.getBoundingClientRect().top <= headerBottom) current = index;
      });

      setActive(current);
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

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="relative">
      {/* Penanda progres: satu garis per project, yang aktif memanjang. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2.5 md:flex lg:right-8"
      >
        {projects.map((project, index) => (
          <span
            key={project.title}
            className={`h-px transition-all duration-500 ease-out ${
              index === active ? "w-7 bg-clay" : "w-3.5 bg-foreground/25"
            }`}
          />
        ))}
      </div>

      {projects.map((project, index) => {
        const next = projects[index + 1];

        return (
          <div
            key={project.title}
            ref={(node) => {
              stageRefs.current[index] = node;
            }}
            className="project-stage sticky flex items-center justify-center py-4 md:py-6"
            style={{ zIndex: index + 1 }}
          >
            <article
              id={`karya-${index + 1}`}
              aria-labelledby={`karya-${index + 1}-judul`}
              className="project-card w-full origin-top overflow-hidden rounded-[0.9rem] bg-background ring-1 ring-leather-deep/12 shadow-[0_50px_90px_-45px_oklch(0.31_0.045_44_/_0.55)] transition-[transform] duration-500 ease-out"
              data-state={index < active ? "buried" : "on-top"}
            >
              {/* Bibir kartu: nomor, cakupan, tahun, dan tautan keluar. */}
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border/70 px-5 py-3 md:px-7">
                <div className="flex items-baseline gap-3 text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="font-display text-sm tabular-nums text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="hidden sm:inline">{project.scope}</span>
                </div>
                <div className="flex items-center gap-4 text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="tabular-nums">{project.year}</span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-draw inline-flex items-center gap-1 pb-0.5 transition-colors hover:text-leather"
                    >
                      Lihat
                      <ArrowUpRight aria-hidden="true" className="size-3" strokeWidth={2} />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid gap-5 px-5 py-5 md:grid-cols-12 md:items-center md:gap-9 md:px-7 md:py-7">
                <figure className="md:col-span-7">
                  <div className="group relative overflow-hidden rounded-[0.4rem] bg-muted ring-1 ring-leather-deep/15">
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={1400}
                      height={1050}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02] motion-reduce:transition-none md:aspect-[4/3]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-leather-deep/10"
                    />
                  </div>
                </figure>

                <div className="md:col-span-5">
                  <h3
                    id={`karya-${index + 1}-judul`}
                    className="font-display text-[1.6rem] leading-[1.1] tracking-[-0.02em] md:text-[2rem]"
                  >
                    {project.title}
                  </h3>

                  {/* Ringkasan dibatasi tingginya supaya kartu selalu muat satu
                      layar; sisa teks memudar di ujung dan tetap terbaca utuh
                      lewat tautan "Lihat". */}
                  <p className="mt-3 max-h-[7.5rem] overflow-hidden whitespace-pre-line text-[0.9375rem] leading-relaxed text-muted-foreground [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)] md:mt-4 md:max-h-[10rem]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-leather/25 px-2.5 py-0.5 text-[0.625rem] uppercase tracking-[0.14em] text-leather"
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
                      className="group mt-5 inline-flex items-center gap-2 text-sm transition-colors hover:text-leather"
                    >
                      Buka project
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* Kaki kartu: petunjuk scroll ke project berikutnya. */}
              <div className="flex items-center justify-between gap-4 border-t border-border/70 px-5 py-3 text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground md:px-7">
                <span className="inline-flex items-center gap-2">
                  <MoveVertical
                    aria-hidden="true"
                    className="size-3.5 text-leather"
                    strokeWidth={1.8}
                  />
                  {next ? "Scroll untuk project berikutnya" : "Project terakhir"}
                </span>
                <span className="tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
