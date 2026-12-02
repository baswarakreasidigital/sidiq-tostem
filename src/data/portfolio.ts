export type PortfolioAreaCategory =
  | "eksterior"
  | "ruang-keluarga"
  | "kamar-interior"
  | "umum";

export interface PortfolioPhoto {
  id: string;
  category: PortfolioAreaCategory;
  title: string;
  caption: string;
  image: string;
  alt: string;
  specHighlight?: string;
}

export interface UnifiedPortfolioPhoto extends PortfolioPhoto {
  projectId: string;
  projectTitle: string;
  location: string;
  typology: string;
  status: string;
  specHighlight: string;
}

export interface PortfolioVideo {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  typology: string;
  status: string;
  defaultSpecHighlight: string;
  photos: PortfolioPhoto[];
  videos: PortfolioVideo[];
}

export const PORTFOLIO_FILTER_TABS: readonly {
  id: "all" | PortfolioAreaCategory;
  label: string;
}[] = [
  { id: "all", label: "Semua Area" },
  { id: "eksterior", label: "Fasad & Eksterior" },
  { id: "ruang-keluarga", label: "Ruang Keluarga & Bukaan" },
  { id: "kamar-interior", label: "Kamar & Interior" },
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "kelapa-gading-meinrad",
    title: "Kelapa Gading House",
    location: "Kelapa Gading, Jakarta Utara",
    typology: "Hunian 2 Lantai",
    status: "Proyek Selesai",
    defaultSpecHighlight: "Natural Black · Bukaan Penuh",
    photos: [
      {
        id: "kg-01",
        category: "eksterior",
        title: "Fasad Depan — Tampak Twilight",
        caption:
          "Komposisi fasad lantai 2 dengan deretan jendela aluminium hitam tinggi yang selaras dengan carport dan pagar modern.",
        image: "/images/portfolio/kelapa-gading/01-fasad-depan.webp",
        alt: "Fasad depan Kelapa Gading House dengan jendela aluminium hitam lantai dua saat senja",
      },
      {
        id: "kg-02",
        category: "eksterior",
        title: "Perspektif Eksterior Hunian 2 Lantai",
        caption:
          "Proporsi bidang kaca tinggi pada lantai atas memaksimalkan pencahayaan alami tanpa mengorbankan privasi.",
        image: "/images/portfolio/kelapa-gading/02-fasad-perspektif.webp",
        alt: "Perspektif eksterior Kelapa Gading House dengan bukaan jendela lantai atas",
      },
      {
        id: "kg-03",
        category: "eksterior",
        title: "Teras Masuk & Pintu Utama Double Door",
        caption:
          "Area teras depan berkanopi dengan taman kering serta pintu utama double door bernuansa kayu gelap.",
        image: "/images/portfolio/kelapa-gading/03-teras-pintu-utama.webp",
        alt: "Teras depan dan pintu utama double door pada Kelapa Gading House",
        specHighlight: "Pintu Utama Double Door · Motif Kayu Gelap",
      },
      {
        id: "kg-05",
        category: "ruang-keluarga",
        title: "Ruang Keluarga & Pintu Geser Courtyard",
        caption:
          "Pintu geser multi-panel berbingkai hitam membuka koneksi langsung antara ruang keluarga, ruang makan, dan taman dalam.",
        image: "/images/portfolio/kelapa-gading/05-ruang-keluarga-sliding.webp",
        alt: "Ruang keluarga terbuka menghadap inner courtyard melalui pintu geser aluminium hitam",
        specHighlight: "Sliding Multi-Panel · Natural Black",
      },
      {
        id: "kg-07",
        category: "ruang-keluarga",
        title: "Dining Area Menghadap Taman Dalam",
        caption:
          "Integrasi ruang makan dan ruang keluarga dengan bingkai profil hitam ramping di sepanjang sisi inner courtyard.",
        image: "/images/portfolio/kelapa-gading/07-dining-sliding.webp",
        alt: "Area makan dan ruang keluarga menghadap bukaan kaca inner courtyard",
      },
      {
        id: "kg-08",
        category: "kamar-interior",
        title: "Kamar Tidur dengan Corner Window 90°",
        caption:
          "Jendela sudut 90° berbingkai hitam menghadirkan sudut pandang terbuka dan pencahayaan dua arah di samping tempat tidur.",
        image: "/images/portfolio/kelapa-gading/08-kamar-corner-window.webp",
        alt: "Kamar tidur dengan jendela sudut 90 derajat aluminium hitam di Kelapa Gading House",
        specHighlight: "Corner Window 90° · Natural Black",
      },
      {
        id: "kg-11",
        category: "kamar-interior",
        title: "Ruang Bermain Anak — Bukaan Lebar Terang",
        caption:
          "Bukaan jendela lebar lantai 2 menghadirkan cahaya alami melimpah dan sirkulasi nyaman untuk aktivitas anak.",
        image: "/images/portfolio/kelapa-gading/11-ruang-anak-jendela.webp",
        alt: "Ruang bermain anak dengan bukaan jendela kaca lebar",
      },
    ],
    videos: [
      {
        id: "kg-video-1",
        title: "Video Tour 1 — Kelapa Gading House",
        subtitle:
          "Draft 1 · Tinjauan menyeluruh fasad, ruang keluarga & courtyard",
        src: "/videos/portfolio/kelapa-gading-draft-1.mp4",
        poster: "/images/portfolio/kelapa-gading/01-fasad-depan.webp",
      },
      {
        id: "kg-video-2",
        title: "Video Tour 2 — Kelapa Gading House",
        subtitle:
          "Draft 2 · Eksplorasi detail ruang, bukaan jendela & pencahayaan",
        src: "/videos/portfolio/kelapa-gading-draft-2.mp4",
        poster: "/images/portfolio/kelapa-gading/05-ruang-keluarga-sliding.webp",
      },
    ],
  },
  {
    id: "semarang-3-storey",
    title: "Semarang 3-Storey House",
    location: "Semarang, Jawa Tengah",
    typology: "Hunian 3 Lantai",
    status: "Tahap Instalasi",
    defaultSpecHighlight: "Unit Pre-Engineered TOSTEM · Proyek Lapangan",
    photos: [
      {
        id: "smg-01",
        category: "eksterior",
        title: "Fasad 3 Lantai dengan Bukaan Kaca Luas",
        caption:
          "Tampak depan bangunan bertingkat 3 lantai dengan jendela dan balkon kaca aluminium yang sudah terpasang.",
        image: "/images/portfolio/semarang/01-fasad-3-lantai.webp",
        alt: "Fasad hunian 3 lantai di Semarang dengan bukaan jendela dan pintu aluminium TOSTEM",
      },
      {
        id: "smg-02",
        category: "eksterior",
        title: "Tampak Depan Balkon & Pintu Bertingkat",
        caption:
          "Proporsi bukaan pintu balkon dan jendela di tiap lantai dirancang selaras dengan garis fasad modern.",
        image: "/images/portfolio/semarang/02-fasad-balkon.webp",
        alt: "Tampak depan balkon dan pintu bertingkat hunian 3 lantai di Semarang",
      },
      {
        id: "smg-03",
        category: "eksterior",
        title: "Perspektif Samping Bangunan Bertingkat",
        caption:
          "Penerapan jendela aluminium bertingkat pada sisi bangunan yang menghadap area terbuka perbukitan.",
        image: "/images/portfolio/semarang/03-perspektif-samping.webp",
        alt: "Perspektif samping bangunan 3 lantai di Semarang saat tahap pemasangan",
      },
      {
        id: "smg-04",
        category: "ruang-keluarga",
        title: "Pintu Geser Multi-Panel & Jendela Atas",
        caption:
          "Pemasangan pintu geser bentang lebar dengan kombinasi transom kaca atas untuk pencahayaan maksimal.",
        image: "/images/portfolio/semarang/04-sliding-door-lebar.webp",
        alt: "Pemasangan pintu geser multi-panel dan jendela atas pada proyek Semarang",
        specHighlight: "Sliding Bentang Lebar + Transom Kaca",
      },
      {
        id: "smg-05",
        category: "eksterior",
        title: "Deretan Jendela Lebar 2 Lantai",
        caption:
          "Susunan jendela geser dan kaca mati berjajar pada area void bertingkat dengan pelindung kaca selama konstruksi.",
        image: "/images/portfolio/semarang/05-jendela-2-lantai.webp",
        alt: "Deretan jendela lebar 2 lantai terpasang pada tahap konstruksi proyek Semarang",
      },
      {
        id: "smg-06",
        category: "umum",
        title: "Pengiriman Kemasan Resmi Pabrikan TOSTEM",
        caption:
          "Unit pre-engineered dan komponen asli TOSTEM tiba dalam kemasan dus pabrikan berlabel resmi di lokasi proyek.",
        image: "/images/portfolio/semarang/06-kemasan-resmi-tostem.webp",
        alt: "Tumpukan dus kemasan resmi komponen TOSTEM di lokasi proyek Semarang",
        specHighlight: "Kemasan Resmi Pabrikan LIXIL TOSTEM",
      },
    ],
    videos: [],
  },
];

export const ALL_PORTFOLIO_PHOTOS: UnifiedPortfolioPhoto[] =
  PORTFOLIO_PROJECTS.flatMap((project) =>
    project.photos.map((photo) => ({
      ...photo,
      projectId: project.id,
      projectTitle: project.title,
      location: project.location,
      typology: project.typology,
      status: project.status,
      specHighlight: photo.specHighlight ?? project.defaultSpecHighlight,
    }))
  );

export const ALL_PORTFOLIO_VIDEOS: PortfolioVideo[] =
  PORTFOLIO_PROJECTS.flatMap((project) => project.videos);

export const DEDICATED_PRODUCT_PAGES = [
  {
    href: "/produk/grants",
    eyebrow: "SERI FLAGSHIP · 21 TIPE WINDOW & DOOR",
    title: "TOSTEM GRANTS Series",
    description:
      "Pintu & jendela panorama flagship (GRANTS & GRANTS PLUS) dengan opsi flat rail 4,5 m dan corner sliding.",
  },
  {
    href: "/perbandingan-jendela-kedap-suara",
    eyebrow: "SOLUSI BISING & HUJAN TROPIS",
    title: "Perbandingan Jendela Kedap Suara (ATIS · VIEW Plus · WE 70)",
    description:
      "Perbandingan sistem jendela aluminium Jepang tahan angin hingga 1.600 Pa dan opsi kaca ganda.",
  },
  {
    href: "/produk/GIESTA",
    eyebrow: "PINTU MASUK · SIMULASI WARNA",
    title: "Pintu Utama GIESTA",
    description:
      "Pintu depan motif kayu & metalik tahan cuaca tropis dengan simulator warna interaktif.",
  },
] as const;

export const GOOGLE_MAPS_STUDIO_URL =
  "https://www.google.com/maps/search/?api=1&query=TOSTEM+Studio+Alam+Sutera+Ruko+The+Element+C15+25BC";
