import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

import diamSedikit from "@/assets/tipografi/diam-sedikit-over-thinking.jpg";
import fridayMojokerto from "@/assets/tipografi/friday-mojokerto.jpg";
import hidupNggakDitanggung from "@/assets/tipografi/hidup-nggak-ditanggung-pemerintah.jpg";
import hidupmuItuMilikmu from "@/assets/tipografi/hidupmu-itu-milikmu.jpg";
import idulFitri from "@/assets/tipografi/idul-fitri-1444-h.jpg";
import loGaBahayaTa from "@/assets/tipografi/lo-ga-bahaya-ta.jpg";
import marhabanRamadhan from "@/assets/tipografi/marhaban-ya-ramadhan.jpg";
import selamatTinggalFebruari from "@/assets/tipografi/selamat-tinggal-februari.jpg";
import tujuhHariRamadhan from "@/assets/tipografi/tujuh-hari-menuju-ramadhan.jpg";
import ucapanOrangLain from "@/assets/tipografi/ucapan-orang-lain.jpg";
import yangHancurItuRencanamu from "@/assets/tipografi/yang-hancur-itu-rencanamu.jpg";

type Category = "Renungan" | "Momen";

type Piece = {
  slug: string;
  title: string;
  note: string;
  category: Category;
  image: string;
  alt: string;
  width: number;
  height: number;
};

/* Arsip desain tipografi. Urutan tampil mengikuti urutan array. */
const pieces: Piece[] = [
  {
    slug: "diam-sedikit-over-thinking",
    title: "Diam Sedikit, Malah Over Thinking",
    note: "Tulisan tangan di atas foto sayap pesawat saat senja. Kata kunci diganti coretan stabilo untuk memberi jeda baca.",
    category: "Renungan",
    image: diamSedikit,
    alt: "Desain tipografi bertuliskan DIAM SEDIKIT MALAH OVER THINKING di atas foto sayap pesawat dan langit jingga",
    width: 1100,
    height: 1100,
  },
  {
    slug: "lo-ga-bahaya-ta",
    title: "Lo Ga Bahaya Ta?",
    note: "Sans-serif tebal di atas bangunan bata. Teks ditempatkan mengikuti ruang kosong di antara objek yang sudah ada di foto.",
    category: "Renungan",
    image: loGaBahayaTa,
    alt: "Desain tipografi bertuliskan Lo ga bahaya ta? di depan gedung bata merah dan lampu lalu lintas",
    width: 1100,
    height: 1100,
  },
  {
    slug: "hidup-nggak-ditanggung-pemerintah",
    title: "Hidup Nggak Ditanggung Pemerintah",
    note: "Huruf berongga dengan garis tepi putih, diletakkan di atas dedaunan gelap supaya kontrasnya tetap terbaca.",
    category: "Renungan",
    image: hidupNggakDitanggung,
    alt: "Desain tipografi huruf berongga bertuliskan HIDUP NGGAK DITANGGUNG PEMERINTAH di atas foto dedaunan",
    width: 1100,
    height: 1100,
  },
  {
    slug: "hidupmu-itu-milikmu",
    title: "Hidupmu Itu Milikmu",
    note: "Tipografi rounded di suasana peron stasiun. Ukuran huruf dibuat berjenjang untuk menahan perhatian di tengah frame.",
    category: "Renungan",
    image: hidupmuItuMilikmu,
    alt: "Desain tipografi bertuliskan HIDUPMU itu MILIKMU di tengah foto peron stasiun kereta",
    width: 1100,
    height: 1100,
  },
  {
    slug: "idul-fitri-1444-h",
    title: "Idul Fitri 1444 H",
    note: "Kaligrafi latin bergaya dekoratif untuk ucapan hari raya, disusun simetris di area langit yang lapang.",
    category: "Momen",
    image: idulFitri,
    alt: "Desain tipografi ucapan selamat hari raya Idul Fitri 1444 H dengan kaligrafi dekoratif di langit biru",
    width: 1100,
    height: 1100,
  },
  {
    slug: "ucapan-orang-lain",
    title: "Tak Seharusnya Ucapan Orang Lain",
    note: "Dua bobot huruf dalam satu komposisi: putih tipis untuk konteks, merah tebal untuk kata yang ditekankan.",
    category: "Renungan",
    image: ucapanOrangLain,
    alt: "Desain tipografi bertuliskan TAK SEHARUSNYA UCAPAN ORANG LAIN MENGHANCURKAN HIDUPMU di hutan gelap",
    width: 1100,
    height: 1100,
  },
  {
    slug: "tujuh-hari-menuju-ramadhan",
    title: "7 Days Until Ramadhan",
    note: "Huruf Arab-Latin berongga di atas riak air. Warna huruf disamakan dengan tone foto supaya terasa menyatu.",
    category: "Momen",
    image: tujuhHariRamadhan,
    alt: "Desain tipografi bertuliskan 7 days until ramadhan di atas foto permukaan air beriak",
    width: 619,
    height: 1100,
  },
  {
    slug: "selamat-tinggal-februari",
    title: "Good Bye Februari, Welcome Maret",
    note: "Dua blok teks berseberangan — perpisahan di kiri atas, penyambutan di kanan bawah — dipisah oleh objek lampu.",
    category: "Momen",
    image: selamatTinggalFebruari,
    alt: "Desain tipografi Good bye Februari dan Welcome Maret di latar foto lampu jalan",
    width: 1100,
    height: 1100,
  },
  {
    slug: "friday-mojokerto",
    title: "Friday — Mojokerto",
    note: "Tulisan tangan besar yang miring, dibingkai tiga panel warna langit yang berbeda.",
    category: "Momen",
    image: fridayMojokerto,
    alt: "Desain tipografi tulisan tangan Friday di atas tiga panel langit dan awan",
    width: 619,
    height: 1100,
  },
  {
    slug: "yang-hancur-itu-rencanamu",
    title: "Yang Hancur Itu Rencanamu",
    note: "Tulisan tangan di dua sudut frame, saling menjawab. Ukuran huruf mengikuti hierarki pesannya.",
    category: "Renungan",
    image: yangHancurItuRencanamu,
    alt: "Desain tipografi bertuliskan yang hancur itu rencanamu bukan masa depanmu di depan dinding dan papan parkir",
    width: 1100,
    height: 1100,
  },
  {
    slug: "marhaban-ya-ramadhan",
    title: "Marhaban Ya Ramadhan",
    note: "Huruf dekoratif beraksen titik, ditempatkan di area langit kosong supaya tidak bertabrakan dengan subjek.",
    category: "Momen",
    image: marhabanRamadhan,
    alt: "Desain tipografi Marhaban ya Ramadhan Kareem di atas foto rumput hijau dan sepatu putih",
    width: 825,
    height: 1100,
  },
];

const filters = ["Semua", "Renungan", "Momen"] as const;
type Filter = (typeof filters)[number];

/* Jarak antar kartu. Nilai < 1 membuat kartu saling menumpuk seperti tumpukan
   cetakan di meja, bukan berjajar renggang. */
const OVERLAP = 0.62;
const GAP = 18;
/* Kartu yang lebih jauh dari ini disembunyikan supaya tidak menumpuk di tepi. */
const REACH = 3;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/* Jarak terdekat dalam carousel yang berputar: dari 11 kartu, kartu ke-10
   sebenarnya hanya 1 langkah ke kiri, bukan 10 ke kanan. */
function wrapOffset(index: number, current: number, total: number) {
  let offset = index - current;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

/* Galeri desain tipografi bergaya coverflow: kartu berjajar melengkung dengan
   perspektif 3D, kartu tengah paling menonjol. Dipakai di beranda sebagai
   bagian "Tipografi". */
export function TypographyGallery() {
  const [filter, setFilter] = useState<Filter>("Semua");
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStart = useRef<{ x: number; moved: boolean } | null>(null);

  const visible = useMemo(
    () => (filter === "Semua" ? pieces : pieces.filter((piece) => piece.category === filter)),
    [filter],
  );
  const total = visible.length;

  /* Ukur lebar panggung supaya tinggi kartu ikut menyesuaikan layar. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => setStageWidth(stage.getBoundingClientRect().width);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  /* Lebar kartu mengikuti rasio aslinya, jadi tidak ada karya yang terpotong.
     Tinggi dijaga sama supaya deretan kartu tetap rata. Di layar sempit kartu
     dibuat lebih besar terhadap lebar panggung, karena tidak banyak ruang untuk
     kartu samping. */
  const cardHeight = Math.round(
    Math.min(
      400,
      Math.max(200, stageWidth > 0 ? stageWidth * (stageWidth < 640 ? 0.6 : 0.355) : 320),
    ),
  );
  const cardWidths = visible.map((piece) => Math.round((cardHeight * piece.width) / piece.height));

  /* Posisi mendatar tiap kartu: dijumlah dari lebar kartu di antaranya, supaya
     kartu potret dan kartu persegi tetap menumpuk dengan jarak yang enak. */
  const offsets = useMemo(() => {
    const result = new Array<number>(total).fill(0);

    for (let index = 0; index < total; index += 1) {
      const offset = wrapOffset(index, current, total);
      if (offset === 0) continue;

      const direction = Math.sign(offset);
      let position = 0;

      for (let step = 1; step <= Math.abs(offset); step += 1) {
        const from = (current + direction * (step - 1) + total) % total;
        const to = (current + direction * step + total) % total;
        const fromWidth = cardWidths[from] ?? cardHeight;
        const toWidth = cardWidths[to] ?? cardHeight;
        position += ((fromWidth + toWidth) / 2) * OVERLAP + GAP;
      }

      result[index] = position * direction;
    }

    return result;
  }, [cardWidths, cardHeight, current, total]);

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setCurrent(((index % total) + total) % total);
    },
    [total],
  );

  const step = useCallback(
    (delta: number) => {
      setCurrent((value) => (((value + delta) % total) + total) % total);
    },
    [total],
  );

  /* Ganti filter: kembali ke kartu pertama supaya penghitung tidak meleset. */
  const changeFilter = (next: Filter) => {
    setFilter(next);
    setCurrent(0);
  };

  const active = visible[current];

  /* Penanda bahwa gestur terakhir adalah geser, bukan klik. Dipakai untuk
     menahan klik kartu sesudah drag supaya carousel tidak ikut membuka karya. */
  const movedRef = useRef(false);
  const dragEndedAt = useRef(0);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStart.current = { x: event.clientX, moved: false };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start) return;

    const dx = event.clientX - start.x;
    if (Math.abs(dx) < 8) return;

    start.moved = true;
    movedRef.current = true;

    if (Math.abs(dx) > 62) {
      step(dx < 0 ? 1 : -1);
      dragStart.current = { x: event.clientX, moved: true };
    }
  };

  const onPointerUp = () => {
    if (movedRef.current) dragEndedAt.current = Date.now();
    dragStart.current = null;
    movedRef.current = false;
    setDragging(false);
  };

  /* Klik diabaikan kalau baru saja selesai menggeser. `click` datang sesudah
     `pointerup`, jadi penanda waktu lebih andal daripada flag biasa. */
  const isDragClick = () => Date.now() - dragEndedAt.current < 260;

  /* Panah kiri/kanan saat panggung sedang difokus. */
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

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

  return (
    <>
      {/* Penyaring kategori. Angka kecil menunjukkan jumlah karya. */}
      <div className="mt-12 flex flex-wrap items-center gap-2 md:mt-14">
        {filters.map((item) => {
          const count =
            item === "Semua" ? pieces.length : pieces.filter((p) => p.category === item).length;
          const isActive = filter === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => changeFilter(item)}
              aria-pressed={isActive}
              className={`group inline-flex items-baseline gap-2 rounded-full border px-4 py-2 text-[0.8125rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
                isActive
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-leather/45 hover:text-foreground"
              }`}
            >
              {item}
              <span
                className={`text-[0.625rem] tabular-nums transition-colors ${
                  isActive ? "text-background/60" : "text-muted-foreground/60"
                }`}
              >
                {pad(count)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Panggung coverflow. Perspektif dipasang di sini supaya kartu punya
          kedalaman, sedangkan transform tiap kartu dihitung di JS. */}
      <div
        ref={stageRef}
        role="group"
        aria-roledescription="korsel"
        aria-label="Galeri desain tipografi"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`relative mt-10 select-none outline-none focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-8 md:mt-14 ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          height: cardHeight + 96,
          perspective: "1800px",
          perspectiveOrigin: "50% 46%",
          touchAction: "pan-y",
        }}
      >
        {visible.map((piece, index) => {
          const offset = wrapOffset(index, current, total);
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          const hidden = distance > REACH;

          const width = cardWidths[index] ?? cardHeight;
          const x = offsets[index] ?? 0;

          return (
            <div
              key={piece.slug}
              className="absolute left-1/2 top-1/2 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] will-change-transform motion-reduce:transition-none"
              style={{
                width,
                height: cardHeight,
                marginTop: -cardHeight / 2,
                zIndex: 40 - distance,
                opacity: hidden ? 0 : distance === 0 ? 1 : distance === 1 ? 0.92 : 0.55,
                pointerEvents: hidden ? "none" : "auto",
                transform: `translate3d(calc(-50% + ${x}px), 0, 0) rotateY(${
                  offset * -31
                }deg) scale(${1 - distance * 0.045})`,
                transformOrigin: "center center",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (isDragClick()) return;
                  if (isActive) setLightbox(true);
                  else goTo(index);
                }}
                aria-label={
                  isActive ? `Perbesar ${piece.title}` : `Tampilkan ${piece.title} di tengah`
                }
                aria-current={isActive ? "true" : undefined}
                className={`group relative block h-full w-full overflow-hidden rounded-[0.4rem] bg-background p-1.5 text-left transition-shadow duration-500 ${
                  isActive
                    ? "shadow-[0_34px_60px_-28px_oklch(0.31_0.045_44_/_0.6)] ring-2 ring-clay/70"
                    : "shadow-[0_22px_40px_-24px_oklch(0.31_0.045_44_/_0.5)] ring-1 ring-border/70"
                }`}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-[0.2rem]">
                  <img
                    src={piece.image}
                    alt={piece.alt}
                    width={piece.width}
                    height={piece.height}
                    loading={distance > 1 ? "lazy" : "eager"}
                    decoding="async"
                    draggable={false}
                    className="block h-full w-full object-cover"
                  />

                  {/* Lapisan gelap tipis pada kartu samping, supaya kartu tengah
                      terasa paling terang tanpa mengubah warna asli karyanya. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-leather-deep transition-opacity duration-700"
                    style={{ opacity: distance === 0 ? 0 : Math.min(0.42, distance * 0.18) }}
                  />

                  {/* Petunjuk perbesar, hanya di kartu tengah. */}
                  {isActive && (
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-leather-deep/85 via-leather-deep/45 to-transparent px-3 pb-2.5 pt-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="font-display text-[0.8125rem] leading-tight text-leather-ink">
                        {piece.title}
                      </span>
                      <Maximize2
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-leather-ink/80"
                        strokeWidth={1.8}
                      />
                    </span>
                  )}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Kendali: panah, penghitung, dan judul karya yang sedang di tengah. */}
      <div className="mt-2 flex flex-col items-center gap-4 md:mt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-leather/50 hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.7} />
            <span className="sr-only">Karya sebelumnya</span>
          </button>

          <p
            aria-live="polite"
            className="min-w-[7.5rem] text-center font-display text-[0.8125rem] tabular-nums text-muted-foreground"
          >
            {pad(current + 1)} <span className="text-muted-foreground/45">/</span> {pad(total)}
          </p>

          <button
            type="button"
            onClick={() => step(1)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-leather/50 hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          >
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.7} />
            <span className="sr-only">Karya berikutnya</span>
          </button>
        </div>

        {active && (
          <p className="max-w-xl text-center text-[0.8125rem] leading-relaxed text-muted-foreground/85">
            {active.note}
          </p>
        )}

        {/* Titik navigasi: satu titik per karya, aktif memanjang. */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {visible.map((piece, index) => (
            <button
              key={piece.slug}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ke karya ${index + 1}: ${piece.title}`}
              aria-current={index === current ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
                index === current ? "w-6 bg-clay" : "w-1.5 bg-border hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Tampilan besar: satu karya penuh. Dirender lewat portal ke <body> supaya
          z-index-nya tidak terkurung stacking context section (`isolate`). */}
      {lightbox &&
        active &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Karya tipografi ${active.title}`}
            className="fixed inset-0 z-[100] flex flex-col bg-leather-deep/97 p-4 backdrop-blur-md md:p-8"
            onClick={() => setLightbox(false)}
          >
            <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 text-leather-ink/70">
              <span className="font-display text-[0.8125rem] tabular-nums">
                {pad(current + 1)} / {pad(total)}
              </span>

              <button
                type="button"
                onClick={() => setLightbox(false)}
                autoFocus
                className="inline-flex size-9 items-center justify-center rounded-full text-leather-ink/80 transition-colors hover:bg-leather-ink/15 hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leather-line"
              >
                <X aria-hidden="true" className="size-4" strokeWidth={1.8} />
                <span className="sr-only">Tutup</span>
              </button>
            </div>

            <div
              className="mx-auto mt-3 flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center justify-center gap-4 md:mt-4"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={active.image}
                alt={active.alt}
                className="max-h-[62vh] w-auto max-w-full rounded-[0.3rem] object-contain shadow-2xl md:max-h-[68vh]"
              />

              <div className="max-w-xl text-center">
                <p className="font-display text-lg leading-snug tracking-tight text-leather-ink md:text-xl">
                  {active.title}
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-leather-ink/60">
                  {active.note}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-leather-ink/25 text-leather-ink/80 transition-colors hover:border-leather-ink/50 hover:bg-leather-ink/10 hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leather-line"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.8} />
                  <span className="sr-only">Karya sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-leather-ink/25 text-leather-ink/80 transition-colors hover:border-leather-ink/50 hover:bg-leather-ink/10 hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leather-line"
                >
                  <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.8} />
                  <span className="sr-only">Karya berikutnya</span>
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
