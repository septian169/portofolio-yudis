import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { CertificateFolder } from "@/components/certificate-folder";
import { ProjectCarousel } from "@/components/project-carousel";
import { TypographyGallery } from "@/components/typography-gallery";
import karyaBoganesa from "@/assets/karya-boganesa.jpg";
import karyaGamingStore from "@/assets/karya-gaming-store.jpg";
import karyaNutriTumbuh from "@/assets/karya-nutritumbuh.png";
import karyaYudisFinance from "@/assets/karya-yudis-finance.jpg";
import potret from "@/assets/potret-septian-yudis.jpg";

const EMAIL = "septianyudis618@gmail.com";
const PHONE = "085807414746";
const PHONE_DISPLAY = "0858-0741-4746";
const PHONE_INTL = "6285807414746";
const WHATSAPP = `https://wa.me/${PHONE_INTL}`;
const CV_PATH = "/cv.pdf";

const socials = [
  {
    label: "Instagram",
    handle: "@yudissptraa._",
    href: "https://instagram.com/yudissptraa._",
    icon: Instagram,
  },
  {
    label: "GitHub",
    handle: "@septian169",
    href: "https://github.com/septian169",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "septianyudis160905",
    href: "https://www.linkedin.com/in/septianyudis160905",
    icon: Linkedin,
  },
  {
    label: "Email",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
  },
] as const;

type Contact = {
  no: string;
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

/* Daftar kontak di bagian Kontak. Urutannya mengikuti array. */
const contacts: Contact[] = [
  {
    no: "01",
    label: "Telepon",
    value: PHONE_DISPLAY,
    href: `tel:+${PHONE_INTL}`,
    icon: Phone,
  },
  {
    no: "02",
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
  },
  {
    no: "03",
    label: "Instagram",
    value: "@yudissptraa._",
    href: "https://instagram.com/yudissptraa._",
    icon: Instagram,
  },
  {
    no: "04",
    label: "LinkedIn",
    value: "linkedin.com/in/septianyudis160905",
    href: "https://www.linkedin.com/in/septianyudis160905",
    icon: Linkedin,
  },
  {
    no: "05",
    label: "GitHub",
    value: "github.com/septian169",
    href: "https://github.com/septian169",
    icon: Github,
  },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Portofolio Yudis" },
      {
        name: "description",
        content: "Portofolio Moch Septian Yudis Saputra",
      },
      { property: "og:title", content: "Moch Septian Yudis Saputra" },
      {
        property: "og:description",
        content: "Karya pilihan, cara kerja, dan kontak Septian Yudis. Terbuka untuk proyek lepas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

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

/* Non-empty tuple: karya pertama dipakai sebagai karya utama, jadi tipenya harus
   dijamin ada (menghindari `projects[0]` bertipe `Project | undefined`). */
const projects: [Project, ...Project[]] = [
  {
    title: "NutriTumbuh",
    year: "2026",
    summary:
      "UI/UX Gizi Anak — Perancangan antarmuka pengguna (UI) aplikasi kesehatan dan pemantauan gizi anak yang dirancang agar mudah dipahami, ramah visual, dan nyaman digunakan oleh orang tua maupun pendamping anak. Fokus utamanya adalah menghadirkan informasi nutrisi dan status tumbuh kembang secara jelas, terstruktur, serta minim hambatan navigasi.",
    scope: "UI/UX, monitoring gizi balita",
    tags: ["UI/UX", "Kesehatan", "Figma"],
    image: karyaNutriTumbuh,
    alt: "Tangkapan layar dashboard NutriTumbuh: catatan nutrisi harian, analisis cerdas, dan perkembangan fisik anak",
    link: "https://www.figma.com/design/RubaK9ekD5d7zUxQZgG0oU/UI-UX-Gizi-Anak?node-id=1-1886&t=XNNmJVZgEbBeMQ6m-1",
  },
  {
    title: "Yudis Finance",
    year: "2026",
    summary:
      "Aplikasi web manajemen keuangan pribadi (personal finance) untuk memantau pemasukan, pengeluaran, tabungan, serta saldo tersedia secara terstruktur. Dilengkapi dashboard ringkasan bulanan, grafik perbandingan 6 bulan terakhir, aksi cepat pencatatan transaksi dan tabungan, serta dokumentasi API berbasis Swagger.",
    scope: "Aplikasi web, keuangan pribadi",
    tags: ["Aplikasi web", "Keuangan", "Dashboard", "Swagger"],
    image: karyaYudisFinance,
    alt: "Tangkapan layar halaman login Yudis Finance dengan panel hijau tua dan formulir masuk",
    link: "https://github.com/septian169/yudis-finance",
  },
  {
    title: "Boganesa",
    year: "2025",
    summary:
      "Aplikasi web manajemen stok barang dapur dan bahan pangan untuk pihak Boganesa UNESA, dikembangkan secara kolaboratif oleh tim mahasiswa Teknik Informatika UNESA. Dilengkapi dashboard ringkasan stok, pencatatan barang masuk dan keluar, serta pelacakan tanggal kedaluwarsa, level reorder, dan lokasi penyimpanan item.\n\nProyek Boganesa dikembangkan untuk menghadirkan solusi antarmuka dan fitur aplikasi yang terorganisir dengan fokus pada kemudahan penggunaan, kejelasan informasi, serta struktur kode yang dapat dipelihara. Selama pengerjaan proyek ini, aku menyusun komponen, alur interaksi pengguna, dan pengelolaan versi kode agar proyek siap dikembangkan lebih lanjut.",
    scope: "Aplikasi web, manajemen stok",
    tags: ["Aplikasi web", "Manajemen stok", "Kolaboratif"],
    image: karyaBoganesa,
    alt: "Tangkapan layar dashboard Boganesa: ringkasan jumlah item, kategori, barang masuk, dan barang keluar",
    link: "https://github.com/septian169/boganesa",
  },
  {
    title: "Gaming Store",
    year: "2025",
    summary:
      "Gaming Store Web Application — Aplikasi web e-commerce bertema gaming yang dirancang untuk memudahkan pengguna menelusuri, membandingkan, dan memilih produk atau item gaming dengan antarmuka yang responsif dan modern. Dibangun untuk menghadirkan alur belanja yang jelas, tata letak visual yang menarik, serta pengalaman pengguna yang nyaman di berbagai ukuran layar.",
    scope: "Desain web, e-commerce",
    tags: ["E-commerce", "Gaming", "Responsif"],
    image: karyaGamingStore,
    alt: "Tangkapan layar beranda FRYN.COM: banner Buy & Sell Gaming Items, Trending Games, dan alur How it Works",
    link: "https://github.com/septian169/Gaming-Store",
  },
];

const tools = ["VS Code", "Kiro", "Figma", "Adobe Illustrator", "Canva", "Microsoft Office"];

const skills = ["Python", "JavaScript", "C++", "HTML", "CSS", "React"];

/* Logo brand (path dari Simple Icons) + satu bentuk khusus untuk Kiro.
   Semua digambar satu warna memakai currentColor. */
const skillLogos: Record<string, string> = {
  "VS Code":
    "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z",
  Kiro: "M12 1.6l2.6 7.8 7.8 2.6-7.8 2.6L12 22.4l-2.6-7.8L1.6 12l7.8-2.6z",
  Figma:
    "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z",
  "Adobe Illustrator":
    "M10.53 10.73c-.1-.31-.19-.61-.29-.92-.1-.31-.19-.6-.27-.89-.08-.28-.15-.54-.22-.78h-.02c-.09.43-.2.86-.34 1.29-.15.48-.3.98-.46 1.48-.14.51-.29.98-.44 1.4h2.54c-.06-.211-.14-.46-.23-.721-.09-.269-.18-.559-.27-.859zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zM14.7 16.83h-2.091c-.069.01-.139-.04-.159-.11l-.82-2.38H7.91l-.76 2.35c-.02.09-.1.15-.19.141H5.08c-.11 0-.14-.061-.11-.18L8.19 7.38c.03-.1.06-.21.1-.33.04-.21.06-.43.06-.65-.01-.05.03-.1.08-.11h2.59c.08 0 .12.03.13.08l3.65 10.3c.03.109 0 .16-.1.16zm3.4-.15c0 .11-.039.16-.129.16H16.01c-.1 0-.15-.061-.15-.16v-7.7c0-.1.041-.14.131-.14h1.98c.09 0 .129.05.129.14v7.7zm-.209-9.03c-.231.24-.571.37-.911.35-.33.01-.65-.12-.891-.35-.23-.25-.35-.58-.34-.92-.01-.34.12-.66.359-.89.242-.23.562-.35.892-.35.391 0 .689.12.91.35.22.24.34.56.33.89.01.34-.11.67-.349.92z",
  Canva:
    "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z",
  "Microsoft Office":
    "M21.53 4.306v15.363q0 .807-.472 1.433-.472.627-1.253.85l-6.888 1.974q-.136.037-.29.055-.156.019-.293.019-.396 0-.72-.105-.321-.106-.656-.292l-4.505-2.544q-.248-.137-.391-.366-.143-.23-.143-.515 0-.434.304-.738.304-.305.739-.305h5.831V4.964l-4.38 1.563q-.533.187-.856.658-.322.472-.322 1.03v8.078q0 .496-.248.912-.25.416-.683.651l-2.072 1.13q-.286.148-.571.148-.497 0-.844-.347-.348-.347-.348-.844V6.563q0-.62.33-1.19.328-.571.874-.881L11.07.285q.248-.136.534-.21.285-.075.57-.075.211 0 .38.031.166.031.364.093l6.888 1.899q.384.11.7.329.317.217.547.52.23.305.353.67.125.367.125.764zm-1.588 15.363V4.306q0-.273-.16-.478-.163-.204-.423-.28l-3.388-.93q-.397-.111-.794-.23-.397-.117-.794-.216v19.68l4.976-1.427q.26-.074.422-.28.161-.204.161-.477z",
  Python:
    "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z",
  JavaScript:
    "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
  "C++":
    "M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z",
  HTML: "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z",
  CSS: "M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63",
  React:
    "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z",
};

function SkillLogo({ name }: { name: string }) {
  const path = skillLogos[name];
  if (!path) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className="size-[1.05rem] shrink-0 fill-current"
    >
      <path d={path} />
    </svg>
  );
}

type Experience = {
  kind: string;
  role: string;
  org: string;
  icon: LucideIcon;
  points: string[];
};

/* Pengalaman kerja dan organisasi. Urutan tampil mengikuti urutan array. */
const experiences: Experience[] = [
  {
    kind: "Magang",
    role: "Magang",
    org: "Lembaga Kemasyarakatan ACT",
    icon: Briefcase,
    points: [
      "Bertanggung jawab dalam merekap dan mengelola data masuk secara terstruktur, akurat, dan efisien.",
      "Bertugas sebagai videografer sekaligus video editor dalam mendokumentasikan kegiatan serta memproduksi konten publikasi lembaga.",
    ],
  },
  {
    kind: "Organisasi",
    role: "Pembina Pramuka",
    org: "Ekstrakurikuler Kepramukaan · Sekolah Dasar",
    icon: Compass,
    points: [
      "Bertanggung jawab membina, mendampingi, dan melatih siswa tingkat kelas 6 Sekolah Dasar dalam kegiatan ekstrakurikuler kepramukaan.",
      "Menyusun serta menyampaikan materi dasar kepramukaan secara interaktif untuk melatih kedisiplinan, kerja sama tim, dan kemandirian peserta didik.",
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        data-site-header
        className="sticky top-0 z-30 border-b border-border/60 bg-cream/80 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-6 py-3 md:gap-x-6 md:px-10">
          <nav
            aria-label="Utama"
            className="flex gap-3 text-[0.8125rem] text-muted-foreground md:gap-8 md:text-sm"
          >
            <a href="#karya" className="link-draw pb-0.5 hover:text-foreground">
              Karya
            </a>
            <a href="#pengalaman" className="link-draw pb-0.5 hover:text-foreground">
              Pengalaman
            </a>
            <a href="#sertifikasi" className="link-draw pb-0.5 hover:text-foreground">
              Sertifikasi
            </a>
            <a href="#tipografi" className="link-draw pb-0.5 hover:text-foreground">
              Tipografi
            </a>
            <a href="#kontak" className="link-draw pb-0.5 hover:text-foreground">
              Kontak
            </a>
          </nav>

          <ul className="flex items-center gap-1">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
                  aria-label={`${social.label} — ${social.handle}`}
                  title={`${social.label} · ${social.handle}`}
                  className="group inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay md:size-9"
                >
                  <social.icon
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 md:size-[1.05rem]"
                    strokeWidth={1.6}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main id="atas">
        <section className="relative isolate px-6 pb-24 pt-10 md:px-10 md:pb-32 md:pt-12">
          <div
            aria-hidden="true"
            className="hero-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]"
          />
          <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-7">
              <h1
                className="rise-in font-display text-[2.75rem] font-medium leading-[1.03] tracking-[-0.025em] md:text-[3.25rem] xl:text-[3.75rem]"
                style={{ animationDelay: "80ms" }}
              >
                Haloo, Kenalin Aku{" "}
                <span className="name-mark font-semibold text-clay">
                  Moch Septian Yudis Saputra
                </span>
              </h1>
              <p
                className="rise-in mt-6 max-w-xl text-[0.975rem] leading-relaxed text-muted-foreground md:mt-7 md:text-base"
                style={{ animationDelay: "160ms" }}
              >
                Mahasiswa aktif Semester 6 Program Studi S1-Teknik informatika di Universitas Negeri
                Surabaya. Mempunyai ketertarikan didunia pemrograman atau di bidang it, seperti
                bidang software development. Memiliki Kemampuan Dasar dalam menggunakan Bahsa
                Pemrograman Seperti Python, C++, Javascript. Orang yang bisa bertanggung jawab atas
                tugas yang diberikan, berkomunikasi dengan baik, termotivasi untuk terus belajar dan
                berkembang sebagai seorang profesional.
              </p>
              <div
                className="rise-in mt-8 flex flex-wrap items-center gap-x-3 gap-y-4 md:mt-9"
                style={{ animationDelay: "240ms" }}
              >
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-colors hover:bg-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
                >
                  <FileText
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                    strokeWidth={1.7}
                  />
                  Lihat CV
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-foreground/25 px-5 py-2.5 text-sm transition-colors hover:border-leather hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
                >
                  <Phone
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-rotate-12"
                    strokeWidth={1.7}
                  />
                  Hubungi saya
                </a>
              </div>

              <p
                className="rise-in mt-4 text-[0.8125rem] text-muted-foreground"
                style={{ animationDelay: "280ms" }}
              >
                Telepon atau WhatsApp:{" "}
                <a
                  href={`tel:+${PHONE_INTL}`}
                  className="link-draw pb-0.5 font-medium text-foreground tabular-nums hover:text-leather"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>

            <figure
              className="rise-in relative mt-16 w-1/2 max-w-[14rem] md:col-span-4 md:col-start-9 md:mt-0 md:w-auto md:max-w-[14.5rem] md:justify-self-end"
              style={{ animationDelay: "200ms" }}
            >
              <div
                aria-hidden="true"
                className="card-glow pointer-events-none absolute inset-x-2 top-10 -z-10 h-4/5 rounded-full"
              />

              {/* Tali lanyard kulit, lurus ke atas dan menyambung ke header. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-1/2 z-0 h-14 w-3 -translate-x-1/2 [mask-image:linear-gradient(to_top,black_50%,transparent)] md:h-[110vh] md:[mask-image:none]"
              >
                <div className="lanyard-strap h-full w-full" />
              </div>

              <div className="group relative -rotate-[1.5deg] rounded-[0.75rem] p-[3px] shadow-[0_36px_64px_-30px_oklch(0.31_0.045_44_/_0.62)] transition-transform duration-500 ease-out hover:rotate-0 motion-reduce:transition-none">
                {/* Panel kulit dompet. */}
                <div className="leather-panel rounded-[0.65rem] p-2.5">
                  <div className="leather-stitch rounded-[0.45rem] p-2">
                    {/* Jendela foto: kantong plastik transparan di dalam dompet. */}
                    <div className="relative overflow-hidden rounded-[0.3rem] bg-leather-deep/60 p-1 shadow-[inset_0_1px_3px_oklch(0.31_0.045_44_/_0.7)]">
                      <div className="relative overflow-hidden rounded-[0.2rem]">
                        <img
                          src={potret}
                          alt="Potret Septian Yudis"
                          width={236}
                          height={354}
                          fetchPriority="high"
                          className="aspect-[2/3] w-full bg-muted object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                        {/* Kilau diagonal yang menyapu saat kartu disentuh. */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-background/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-leather-deep/40"
                        />
                      </div>
                    </div>

                    {/* Data pemilik, dicetak di panel kulit. */}
                    <div className="mt-3 flex items-start justify-between gap-2 px-0.5 text-leather-ink">
                      <div>
                        <p className="font-display text-base font-medium leading-tight tracking-tight">
                          Septian Yudis
                        </p>
                        <p className="mt-1 text-[0.5625rem] uppercase tracking-[0.16em] text-leather-ink/65">
                          Mahasiswa Informatika
                        </p>
                      </div>
                      <span className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-leather-ink/25 px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] text-leather-ink/80">
                        <span
                          aria-hidden="true"
                          className="size-1 animate-pulse rounded-full bg-leather-line"
                        />
                        Aktif
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-leather-ink/20 px-0.5 pt-2 text-[0.5625rem] uppercase tracking-[0.14em] text-leather-ink/60">
                      <span className="tabular-nums">ID · 2026</span>
                      <span>Indonesia</span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="barcode-leather mt-2 h-5 w-full rounded-[1px]"
                    />
                  </div>
                </div>

                {/* Celah tempat tali masuk, di bibir atas dompet. */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 h-[3px] w-9 -translate-x-1/2 rounded-b-full bg-leather-deep/80"
                />
              </div>

              <figcaption className="sr-only">
                Kartu identitas Moch Septian Yudis Saputra, mahasiswa Teknik Informatika, Indonesia
              </figcaption>
            </figure>
          </div>

          <div
            className="rise-in mt-16 border-t border-border pt-6 md:mt-20"
            style={{ animationDelay: "300ms" }}
            aria-labelledby="keterampilan"
          >
            <div className="grid gap-10 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <h2 id="keterampilan" className="text-sm text-muted-foreground">
                  Keterampilan
                </h2>
                <p className="mt-3 max-w-[17rem] text-[0.8125rem] leading-relaxed text-muted-foreground/80">
                  Lingkungan kerja dan skills saya
                </p>
              </div>

              <div className="grid gap-10 md:col-span-8 md:col-start-5 md:grid-cols-2 md:gap-10">
                <div>
                  <h3 className="text-sm text-muted-foreground">Perangkat kerja</h3>
                  <ul className="mt-4">
                    {tools.map((tool) => (
                      <li
                        key={tool}
                        className="group flex items-center gap-3 border-b border-border py-3"
                      >
                        <span className="text-leather">
                          <SkillLogo name={tool} />
                        </span>
                        <span className="transition-colors group-hover:text-leather">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm text-muted-foreground">Skills</h3>
                  <ul className="mt-4">
                    {skills.map((skill) => (
                      <li
                        key={skill}
                        className="group flex items-center gap-3 border-b border-border py-3"
                      >
                        <span className="text-leather transition-colors group-hover:text-leather-deep">
                          <SkillLogo name={skill} />
                        </span>
                        <span className="transition-colors group-hover:text-leather">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="karya" className="relative isolate mt-28 scroll-mt-24 md:mt-36">
          {/* Panggung gelap: cokelat kulit tua, satu cahaya clay di sudut kanan
              atas supaya section terasa di sorot, bukan sekadar hitam. */}
          <div
            aria-hidden="true"
            className="karya-dark-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
          />

          <div className="py-14 md:py-20">
            <div className="mx-auto max-w-6xl px-6 md:px-10">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-[0.6875rem] uppercase tracking-[0.22em] text-muted-foreground">
                <h2 className="text-sm font-medium tracking-[0.3em] text-foreground md:text-base">
                  Karya Pilihan
                </h2>
                <span className="tabular-nums">2025 — 2026</span>
              </div>
              <p className="mt-5 max-w-xl text-[0.8125rem] leading-relaxed text-muted-foreground/85">
                Geser untuk menelusuri arsip: tiap kartu adalah satu project utuh — ringkasan,
                cakupan kerja, dan tautannya.
              </p>
            </div>

            {/* Dek kartu putih: satu project satu slide, digeser horizontal. */}
            <div className="mx-auto mt-10 max-w-6xl md:mt-14">
              <div className="md:pl-[max(1.5rem,calc((100%-72rem)/2+2.5rem))]">
                <ProjectCarousel projects={projects} />
              </div>
            </div>
          </div>
        </section>

        {/* Jahitan penyambung: pita cream tipis + garis dengan simpul clay.
            Fungsinya menjembatani ujung latar karya dan bagian pengalaman supaya
            peralihannya terasa satu tarikan napas, bukan celah kosong. */}
        <div aria-hidden="true" className="seam-wash relative">
          <div className="mx-auto flex max-w-6xl items-center gap-5 px-6 py-12 md:px-10 md:py-16">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-leather/20 to-leather/40" />
            <span className="seam-knot size-1.5 shrink-0 rotate-45" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-leather/20 to-leather/40" />
          </div>
        </div>

        <section id="pengalaman" className="relative isolate scroll-mt-24">
          <div
            aria-hidden="true"
            className="pengalaman-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
          />

          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid gap-10 pt-2 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <h2 className="text-sm text-muted-foreground">Pengalaman</h2>
                <p className="mt-3 max-w-[17rem] text-[0.8125rem] leading-relaxed text-muted-foreground/80">
                  Kerja dan organisasi yang membentuk cara aku bekerja.
                </p>
              </div>

              <div className="md:col-span-8 md:col-start-5">
                <p className="font-display text-3xl leading-[1.25] tracking-[-0.01em] md:text-[2.5rem]">
                  Pengalaman Kerja <em className="text-clay">dan</em> Organisasi
                </p>
                <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                  Pengalaman Kerja dan Organisasi yang aku dapatkan
                </p>

                <ol className="mt-14 md:mt-16">
                  {experiences.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <li key={item.org} className="group relative pl-10 md:pl-14">
                        {/* Garis waktu: menyambung antar entri, berhenti di entri terakhir. */}
                        {index < experiences.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[0.6875rem] top-8 bottom-0 w-px bg-gradient-to-b from-leather/35 via-border to-transparent md:left-[1.1875rem]"
                          />
                        )}

                        {/* Simpul penanda entri. */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-0 inline-flex size-6 items-center justify-center rounded-full border border-leather/30 bg-background text-leather transition-colors duration-300 group-hover:border-leather group-hover:bg-leather group-hover:text-leather-ink md:size-10"
                        >
                          <Icon className="size-3 md:size-[1.05rem]" strokeWidth={1.7} />
                        </span>

                        <div className="border-b border-border pb-10 md:pb-12">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                            <h3 className="font-display text-2xl leading-tight tracking-tight md:text-[1.75rem]">
                              {item.role}
                            </h3>
                            <span className="rounded-full border border-leather/25 px-2.5 py-0.5 text-[0.625rem] uppercase tracking-[0.16em] text-leather">
                              {item.kind}
                            </span>
                          </div>

                          <p className="mt-2 text-sm text-muted-foreground">{item.org}</p>

                          <ul className="mt-5 space-y-3">
                            {item.points.map((point) => (
                              <li
                                key={point}
                                className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.6em] size-1 shrink-0 rounded-full bg-clay/70 transition-colors duration-300 group-hover:bg-clay"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="sertifikasi" className="relative isolate mt-32 scroll-mt-24 md:mt-48">
          <div
            aria-hidden="true"
            className="sertifikasi-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
          />

          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid gap-10 border-t border-border pt-5 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <h2 className="text-sm text-muted-foreground">Sertifikasi</h2>
                <p className="mt-3 max-w-[17rem] text-[0.8125rem] leading-relaxed text-muted-foreground/80">
                  Sertifikat Saya
                </p>
              </div>

              <div className="md:col-span-8 md:col-start-5">
                <p className="font-display text-3xl leading-[1.25] tracking-[-0.01em] md:text-[2.5rem]">
                  Sertifikasi <em className="text-clay">&amp;</em> pencapaian
                </p>
                <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                  Sertifikat yang aku dapatkan untuk mengupgrade diri sendiri, serta belajar terus
                  berkembang.
                </p>
              </div>
            </div>

            <CertificateFolder />
          </div>
        </section>

        <section
          id="tipografi"
          className="relative isolate mt-20 scroll-mt-24 overflow-x-clip md:mt-28"
        >
          <div
            aria-hidden="true"
            className="tipografi-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
          />

          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid gap-10 border-t border-border pt-5 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <h2 className="text-sm text-muted-foreground">Tipografi</h2>
                <p className="mt-3 max-w-[17rem] text-[0.8125rem] leading-relaxed text-muted-foreground/80">
                  Arsip desain tipografi.
                </p>
              </div>

              <div className="md:col-span-8 md:col-start-5">
                <p className="font-display text-3xl leading-[1.25] tracking-[-0.01em] md:text-[2.5rem]">
                  Bonus: <em className="text-clay">bermain</em> dengan huruf
                </p>
                <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                  Di luar kode dan rancangan antarmuka, aku suka menaruh kata di atas foto —
                  mengatur bobot, jarak, dan kontras supaya satu kalimat bisa terasa utuh. Ini
                  kumpulan yang paling aku suka dari arsip itu.
                </p>
              </div>
            </div>

            <TypographyGallery />
          </div>
        </section>

        <section id="kontak" className="relative isolate mt-32 scroll-mt-24 md:mt-48">
          <div
            aria-hidden="true"
            className="kontak-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
          />

          <div className="mx-auto max-w-6xl px-6 pb-24 md:px-10 md:pb-32">
            <div className="grid gap-10 border-t border-border pt-5 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <h2 className="text-sm text-muted-foreground">Kontak</h2>
                <p className="mt-3 max-w-[17rem] text-[0.8125rem] leading-relaxed text-muted-foreground/80">
                  Terbuka untuk magang di bidang pengembangan web, UI/UX, dan pengolahan data.
                </p>
              </div>

              <div className="md:col-span-8 md:col-start-5">
                <p className="font-display text-[2.5rem] leading-[1.08] tracking-[-0.02em] md:text-[3.25rem]">
                  Siap <em className="text-clay">magang</em> dan bertumbuh di tim kamu.
                </p>
                <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
                  Aku mahasiswa semester 6 Teknik Informatika UNESA yang sedang mencari tempat
                  magang di bidang pengembangan web, UI/UX, maupun pengolahan data. Empat karya di
                  atas bisa kamu nilai langsung — dari dashboard gizi anak sampai aplikasi keuangan.
                  Dari pengalaman magang di Lembaga Kemasyarakatan ACT dan membina Pramuka, aku
                  terbiasa bekerja rapi, berkomunikasi, dan bertanggung jawab atas tugas yang
                  dipegang. Kalau timmu punya kuota magang, aku senang mendiskusikan kecocokannya.
                </p>
              </div>
            </div>

            {/* Daftar kontak bernomor, gaya editorial. */}
            <ol className="mt-16 md:mt-20">
              {contacts.map((contact) => {
                const Icon = contact.icon;
                const isExternal = contact.href.startsWith("http");

                return (
                  <li key={contact.label} className="group border-t border-border last:border-b">
                    <a
                      href={contact.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer noopener" : undefined}
                      className="grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-3 gap-y-1.5 py-5 transition-colors md:grid-cols-[3rem_11rem_1fr_auto] md:gap-x-6 md:py-7"
                    >
                      {/* Nomor urut: penanda editorial, memudar saat hover. */}
                      <span className="col-start-1 row-start-1 font-display text-sm tabular-nums text-muted-foreground/60 transition-colors group-hover:text-clay md:text-base">
                        {contact.no}
                      </span>

                      {/* Nama kanal: kecil, huruf kapital, dengan ikon. */}
                      <span className="col-start-2 row-start-1 flex items-center gap-2.5 text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground md:col-start-2 md:text-sm md:tracking-[0.14em]">
                        <Icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-leather transition-transform duration-300 group-hover:-translate-y-0.5"
                          strokeWidth={1.7}
                        />
                        {contact.label}
                      </span>

                      {/* Nilai kontak: elemen utama, turun ke baris kedua di mobile. */}
                      <span className="col-span-2 col-start-2 row-start-2 min-w-0 break-words font-display text-lg leading-snug tracking-tight transition-colors group-hover:text-clay md:col-span-1 md:col-start-3 md:row-start-1 md:text-xl">
                        {contact.value}
                      </span>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="col-start-3 row-start-1 size-4 shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leather md:col-start-4 md:size-[1.15rem]"
                        strokeWidth={1.7}
                      />
                    </a>
                  </li>
                );
              })}
            </ol>

            {/* Ajakan utama: dua tombol aksi. */}
            <div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-4 md:mt-16">
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Tawaran Magang untuk Septian Yudis")}`}
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-colors hover:bg-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
              >
                <Mail
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                  strokeWidth={1.7}
                />
                Tawarkan magang
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 rounded-full border border-foreground/25 px-6 py-3 text-sm transition-colors hover:border-leather hover:bg-leather hover:text-leather-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
              >
                <Phone
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-rotate-12"
                  strokeWidth={1.7}
                />
                WhatsApp
              </a>
              <a
                href={CV_PATH}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-leather"
              >
                <FileText
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                  strokeWidth={1.7}
                />
                Lihat CV (PDF)
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-3 border-t border-border px-6 py-8 text-sm text-muted-foreground md:px-10">
        <span>© 2026 Septian Yudis</span>
        <a href="#atas" className="link-draw pb-0.5 hover:text-foreground">
          Kembali ke atas
        </a>
      </footer>
    </div>
  );
}
