import { ArrowUpRight, BadgeCheck, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import sertifikatAwsAi from "@/assets/sertifikat-aws-ai-practitioner.png";
import sertifikatDicoding from "@/assets/sertifikat-dicoding.png";
import sertifikatIbm from "@/assets/sertifikat-ibm-granite.png";
import sertifikatOrbit from "@/assets/sertifikat-orbit-aws-restart.png";

type Certificate = {
  slug: string;
  title: string;
  issuer: string;
  kind: string;
  date: string;
  validity: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  imageAlt: string;
  description: string;
};

/* Tambah sertifikat baru cukup di sini: satu objek per sertifikat. Urutan array
   menentukan urutan lembaran di dalam folder. Komponen di bawah menangani jumlah
   berapa pun — hanya beberapa lembaran teratas yang dikipas, sisanya tetap
   terjangkau lewat tombol panah dan daftar di bawah folder.

   Tuple non-kosong: lembaran aktif diambil lewat indeks, jadi tipenya harus
   dijamin ada (menghindari `certificates[0]` bertipe `Certificate | undefined`). */
const certificates: [Certificate, ...Certificate[]] = [
  {
    slug: "dicoding-kiro",
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    kind: "Sertifikat Kompetensi Kelulusan",
    date: "11 Juli 2026",
    validity: "Berlaku hingga 11 Juli 2029",
    credentialId: "GRX5W7QLRZ0M",
    verifyUrl: "https://www.dicoding.com/certificates/GRX5W7QLRZ0M",
    image: sertifikatDicoding,
    imageAlt:
      "Sertifikat kelulusan Dicoding Indonesia untuk kelas Spec-Driven Development dengan Kiro atas nama Moch Septian Yudis Saputra",
    description:
      "Kelas ini membahas pendekatan spec-driven development: menulis spesifikasi yang jelas sebelum menulis kode, lalu memakai Kiro untuk menerjemahkannya menjadi implementasi. Materi menekankan alur kerja yang terstruktur — dari requirement, desain, hingga daftar task — supaya hasilnya konsisten dan mudah ditinjau.",
  },
  {
    slug: "orbit-aws-restart",
    title: "AWS re/Start Program",
    issuer: "Orbit Future Academy",
    kind: "Certificate of Completion",
    date: "September 2026",
    validity: "Tanpa masa berlaku",
    credentialId: "AWS re/Start",
    verifyUrl: "https://orbitfutureacademy.com",
    image: sertifikatOrbit,
    imageAlt:
      "Sertifikat kelulusan Orbit Future Academy untuk program AWS re/Start atas nama Moch Septian Yudis Saputra",
    description:
      "Program pelatihan intensif cloud computing di Jakarta yang menyiapkan peserta untuk karier di bidang cloud. Cakupannya meliputi dasar-dasar AWS, Linux, networking, keamanan, hingga praktik kerja tim di laboratorium, ditutup dengan sertifikat kelulusan resmi.",
  },
  {
    slug: "ibm-granite",
    title: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    kind: "Sertifikat Kelulusan",
    date: "10 Juli 2025",
    validity: "Tanpa masa berlaku",
    credentialId: "17ccd488-9082-483e",
    verifyUrl: "https://www.credly.com/badges/17ccd488-9082-483e-bcdc-8f3afd47bfe5",
    image: sertifikatIbm,
    imageAlt:
      "Sertifikat IBM SkillsBuild untuk kelas Code Generation and Optimization Using IBM Granite atas nama Moch Septian Yudis Saputra",
    description:
      "Kelas pengenalan model bahasa besar IBM Granite untuk membantu penulisan dan penyempurnaan kode: cara menyusun prompt yang tepat, menghasilkan potongan kode, serta meninjau dan mengoptimalkannya. Kredensial diterbitkan lewat Credly dan bisa diverifikasi publik.",
  },
  {
    slug: "aws-ai-practitioner",
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    kind: "Sertifikasi Profesional",
    date: "26 November 2026",
    validity: "Berlaku hingga 26 November 2029",
    credentialId: "e0ece181be4246aea7c700a6ca0d3824",
    verifyUrl: "https://aws.amazon.com/verification",
    image: sertifikatAwsAi,
    imageAlt:
      "Sertifikat AWS Certified AI Practitioner atas nama Moch Septian Yudis Saputra dengan nomor validasi e0ece181be4246aea7c700a6ca0d3824",
    description:
      "Sertifikasi yang memvalidasi pemahaman konsep AI dan machine learning, ragam layanan AI generatif di AWS, serta cara memilih dan menerapkan solusi AI secara bertanggung jawab. Kredensial ini berlaku hingga 26 November 2029.",
  },
];

/* Berapa lembaran yang dikipas keluar dari folder. Sisanya tetap terjangkau lewat
   panah dan daftar di bawah, jadi folder tidak melar walau isinya puluhan. */
const MAX_FAN = 4;

/* Geometri kipasan (persen terhadap kotak folder 1000×700).

   Sertifikat selebar 70% kotak supaya isinya yang jadi fokus, sementara saku
   folder hanya bibir tipis di bawahnya. Lebar itu juga menyisakan ruang di kanan
   untuk tab folder, jadi siluet folder arsipnya tetap terbaca. Semua lembar
   menampilkan sertifikatnya masing-masing, jadi bibir yang menyembul di belakang
   pun terbaca sebagai berkas lain, bukan kertas kosong.

   Saat folder disentuh (kursor masuk / fokus keyboard), kipasan terbuka seperti
   dek berkas yang ditarik keluar: tiap lembar naik, bergeser ke kanan, dan
   berputar lebih jauh dari lembar di depannya — jadi semua sertifikat terlihat.

   `stepUp`/`stepRight`/`rotStep` berupa daftar berurutan dari lembar depan. */
const FAN = {
  width: 70,
  left: 4,
  closed: {
    top: 14,
    stepUp: [2.4, 2.4, 2.4],
    stepRight: [0.9, 0.9, 0.9],
    rotStep: [1, 1, 1],
  },
  open: {
    top: 16,
    stepUp: [3.4, 3.1, 2.8],
    stepRight: [4.6, 4.2, 3.8],
    rotStep: [5, 4.6, 4.2],
  },
};

/* Nilai kumulatif untuk lembar ke-`order`: jarak dari lembar depan dijumlahkan
   berurutan dari daftar. */
const cumulative = (steps: number[], order: number) => {
  let total = 0;
  for (let i = 0; i < order; i += 1) {
    total += steps[Math.min(i, steps.length - 1)] ?? 0;
  }
  return total;
};

/* Badan folder: badan dengan tab menjulang di kanan atas — siluet khas folder
   arsip. Bahu tab miring, dan sisi atas badan berada di bawah puncak lembaran,
   jadi sertifikat terlihat menyembul keluar dari dalamnya. */
const FOLDER_BACK_PATH =
  "M 10 700 L 10 262 Q 10 232 40 232 L 716 232 L 790 150 Q 800 140 818 140 L 968 140 Q 990 140 990 162 L 990 700 Z";

/* Saku depan: bibir folder yang menutupi pangkal lembaran, dengan sudut atas
   membulat seperti lipatan kertas. */
const FOLDER_FRONT_PATH =
  "M 26 700 L 26 566 Q 26 536 56 536 L 944 536 Q 974 536 974 566 L 974 700 Z";

/* Garis lipatan di bibir atas saku: pantulan tipis supaya saku terbaca sebagai
   kertas yang dilipat, bukan kotak datar. */
const FOLDER_FRONT_EDGE = "M 26 566 Q 26 536 56 536 L 944 536 Q 974 536 974 566";

const pad = (value: number) => String(value).padStart(2, "0");

/* Bagian Sertifikasi berbentuk folder arsip. Lembaran sertifikat terselip di dalam
   saku; saat folder disentuh (kursor masuk atau fokus keyboard) kipasannya terbuka
   dan semua lembar naik keluar seperti berkas yang ditarik dari folder. Klik
   lembaran untuk mengeluarkannya ke depan, klik lagi untuk ukuran penuh. */
export function CertificateFolder() {
  const total = certificates.length;
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  /* Kipasan terbuka saat kursor/fokus ada di folder. Disimpan sebagai state (bukan
     CSS murni) karena posisi tiap lembar dihitung dari geometri di bawah. */
  const [open, setOpen] = useState(false);

  /* `current` selalu dalam rentang, tapi indeks numerik pada tuple tetap bisa
     bertipe undefined; jatuh ke lembaran pertama supaya tipenya pasti. */
  const active = certificates[current] ?? certificates[0];

  const step = useCallback(
    (delta: number) => {
      setCurrent((value) => (((value + delta) % total) + total) % total);
    },
    [total],
  );

  const goTo = (index: number) => setCurrent(((index % total) + total) % total);

  /* Geser horizontal untuk berpindah lembaran. */
  const dragStart = useRef<number | null>(null);
  const moved = useRef(false);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
    moved.current = false;
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const dx = event.clientX - dragStart.current;
    if (Math.abs(dx) < 8) return;

    moved.current = true;
    if (Math.abs(dx) > 56) {
      step(dx < 0 ? 1 : -1);
      dragStart.current = event.clientX;
    }
  };

  const endDrag = () => {
    dragStart.current = null;
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      step(-1);
    }
  };

  /* Tampilan besar: Escape menutup, panah kiri/kanan tetap bisa mengganti. */
  useEffect(() => {
    if (!lightbox) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, step]);

  /* Kipasan: lembaran aktif di depan, sisanya di belakangnya sesuai urutan array. */
  const others = certificates
    .map((certificate, index) => ({ certificate, index }))
    .filter((entry) => entry.index !== current);
  const papers = [
    { certificate: active, index: current, isActive: true },
    ...others.slice(0, MAX_FAN - 1).map((entry) => ({ ...entry, isActive: false })),
  ];
  const hiddenCount = others.length - (papers.length - 1);

  return (
    <>
      {/* Kontrol: penghitung, asal lembaran, dan tombol ganti. */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 md:mt-14">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p aria-live="polite" className="font-display text-sm tabular-nums text-muted-foreground">
            {pad(current + 1)} <span className="text-muted-foreground/45">/</span> {pad(total)}
          </p>
          <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-leather">
            {active.issuer}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-leather/50 hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={1.7} />
            <span className="sr-only">Sertifikat sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-leather/50 hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.7} />
            <span className="sr-only">Sertifikat berikutnya</span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-8 md:mt-6 md:grid-cols-12 md:items-start md:gap-10">
        {/* Folder arsip: panel belakang bertab, kipasan lembaran, panel depan. */}
        <div className="md:col-span-7">
          <div
            role="group"
            aria-roledescription="folder sertifikat"
            aria-label="Folder sertifikat. Arahkan kursor ke lembaran lalu klik untuk mengeluarkannya."
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onKeyDown={onKeyDown}
            onPointerEnter={() => setOpen(true)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            className="cert-folder relative select-none outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay"
          >
            <div className="relative aspect-[1000/780]">
              {/* Panel belakang folder: manila terang dengan tab di kanan atas. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 780"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full"
              >
                <defs>
                  <linearGradient id="cert-folder-back" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" className="folder-stop-back-light" />
                    <stop offset="100%" className="folder-stop-back" />
                  </linearGradient>
                </defs>
                <path d={FOLDER_BACK_PATH} fill="url(#cert-folder-back)" />
                <path d={FOLDER_BACK_PATH} className="folder-back-edge" />
              </svg>

              {/* Kipasan lembaran sertifikat. */}
              {papers.map(({ certificate, index, isActive }, order) => {
                const g = open ? FAN.open : FAN.closed;

                return (
                  <button
                    key={certificate.slug}
                    type="button"
                    onClick={() => {
                      if (moved.current) return;
                      if (isActive) setLightbox(true);
                      else goTo(index);
                    }}
                    aria-label={
                      isActive
                        ? `Perbesar sertifikat ${certificate.title}`
                        : `Keluarkan sertifikat ${certificate.title} dari folder`
                    }
                    aria-current={isActive}
                    className="cert-fan-sheet absolute text-left"
                    style={
                      {
                        top: `${g.top - cumulative(g.stepUp, order)}%`,
                        left: `${FAN.left + cumulative(g.stepRight, order)}%`,
                        width: `${FAN.width}%`,
                        zIndex: 40 - order,
                        "--rot": `${(order - 1) * (g.rotStep[0] ?? 0)}deg`,
                      } as CSSProperties
                    }
                  >
                    <span className="cert-fan-paper relative block">
                      {/* Lembar sertifikat: kertas putih dengan gambar di dalamnya.
                          Semua lembar menampilkan sertifikatnya, termasuk yang di
                          belakang — jadi bibir yang menyembul di atas saku terbaca
                          sebagai berkas lain, bukan kertas kosong. */}
                      <span
                        key={`${certificate.slug}-${isActive}`}
                        className="cert-fan-face relative block overflow-hidden rounded-[2px] ring-1 ring-leather-deep/15"
                      >
                        <img
                          src={certificate.image}
                          alt={certificate.imageAlt}
                          width={1200}
                          height={848}
                          decoding="async"
                          draggable={false}
                          className="block aspect-[1200/848] w-full object-cover object-top"
                        />
                      </span>
                    </span>
                  </button>
                );
              })}

              {/* Panel depan: saku folder yang menutupi pangkal lembaran. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 780"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-50 size-full"
              >
                <defs>
                  <linearGradient id="cert-folder-front" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" className="folder-stop-front-light" />
                    <stop offset="45%" className="folder-stop-front-mid" />
                    <stop offset="100%" className="folder-stop-front-deep" />
                  </linearGradient>
                </defs>
                <path d={FOLDER_FRONT_PATH} fill="url(#cert-folder-front)" />
                <path d={FOLDER_FRONT_EDGE} className="folder-front-edge" />
                <path d={FOLDER_FRONT_PATH} className="folder-front-outline" />
              </svg>

              {/* Label di kaki folder: jumlah sertifikat dan nomor lembaran. */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex items-end justify-between gap-3 px-[7%] pb-[4.5%]">
                <span className="inline-flex items-baseline gap-1.5 text-leather-deep/80">
                  <span className="font-display text-lg leading-none tabular-nums md:text-xl">
                    {pad(total)}
                  </span>
                  <span className="text-[0.5625rem] uppercase tracking-[0.16em]">Sertifikat</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.5625rem] uppercase tracking-[0.16em] text-leather-deep/60">
                  <BadgeCheck aria-hidden="true" className="size-3 shrink-0" strokeWidth={1.9} />
                  <span className="tabular-nums">
                    {pad(current + 1)} / {pad(total)}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Petunjuk singkat di bawah folder. */}
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground/70">
            <span aria-hidden="true" className="h-px w-5 bg-leather/35" />
            <span>Klik lembaran untuk mengeluarkannya</span>
            {hiddenCount > 0 && (
              <span className="text-muted-foreground/55">
                · {hiddenCount} lembar lain lewat panah
              </span>
            )}
            <span aria-hidden="true" className="h-px w-5 bg-leather/35" />
          </p>
        </div>

        {/* Rincian lembaran yang sedang keluar. */}
        <div className="md:col-span-5">
          <h3 className="font-display text-2xl leading-tight tracking-tight md:text-[1.75rem]">
            {active.title}
          </h3>
          <p className="mt-1.5 text-[0.8125rem] uppercase tracking-[0.14em] text-leather">
            {active.issuer}
          </p>

          <p className="mt-2 text-[0.75rem] text-muted-foreground/70">{active.kind}</p>

          <p className="mt-4 leading-relaxed text-muted-foreground">{active.description}</p>

          <dl className="mt-5 grid gap-2 border-t border-border pt-4 text-[0.8125rem] sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground/70">Diterbitkan</dt>
              <dd>{active.date}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground/70">Masa berlaku</dt>
              <dd>{active.validity}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted-foreground/70">ID kredensial</dt>
              <dd className="break-all font-mono text-[0.75rem]">{active.credentialId}</dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a
              href={active.verifyUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="link-draw inline-flex items-center gap-1.5 pb-0.5 text-muted-foreground transition-colors hover:text-leather"
            >
              Verifikasi kredensial
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            </a>
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-leather"
            >
              <Maximize2 aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
              Lihat ukuran penuh
            </button>
          </div>
        </div>
      </div>

      {/* Daftar semua sertifikat sebagai tab berkas: tetap ringkas walau
          jumlahnya banyak. */}
      <ul className="mt-10 flex flex-wrap gap-1.5 border-t border-border pt-5">
        {certificates.map((certificate, index) => {
          const isActive = index === current;

          return (
            <li key={certificate.slug}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-pressed={isActive}
                title={`${certificate.title} · ${certificate.issuer}`}
                className={`inline-flex items-baseline gap-2 rounded-full border px-3 py-1.5 text-[0.75rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-leather/45 hover:text-foreground"
                }`}
              >
                <span className="tabular-nums opacity-60">{pad(index + 1)}</span>
                <span className="max-w-[11rem] truncate">{certificate.issuer}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Tampilan besar lembaran. Dirender lewat portal ke <body> supaya
          z-index-nya tidak terkurung stacking context section (`isolate`). */}
      {lightbox &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Sertifikat ${active.title}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-leather-deep/90 p-4 backdrop-blur-md md:p-10"
            onClick={() => setLightbox(false)}
          >
            <div
              className="max-h-full w-full max-w-4xl overflow-auto rounded-md bg-background p-3 shadow-2xl md:p-4"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-3">
                <div>
                  <h3 className="font-display text-lg leading-tight tracking-tight md:text-xl">
                    {active.title}
                  </h3>
                  <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">{active.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(false)}
                  autoFocus
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
                >
                  <X aria-hidden="true" className="size-4" strokeWidth={1.8} />
                  <span className="sr-only">Tutup</span>
                </button>
              </div>
              <img
                src={active.image}
                alt={active.imageAlt}
                className="w-full rounded-[0.2rem] ring-1 ring-border"
              />
              <p className="mt-3 text-[0.75rem] text-muted-foreground">
                {active.date} · {active.validity}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
