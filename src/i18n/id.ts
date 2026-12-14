import { profileConfig } from "@/data/profileConfig";
import type { PortfolioDictionary } from "./types";

const imgs = profileConfig.editorialImages;

export const id: PortfolioDictionary = {
  meta: {
    title: "Sabrian Eka Putra (Rian) — Administrasi HR, IT Support & Sistem Informasi",
    description:
      "Portofolio pribadi Sabrian Eka Putra (Rian) — Human Resources Administrator & IT Support, lulusan Sistem Informasi UIN Raden Intan Lampung dengan fokus HRIS/HRMS, pengelolaan data, dan optimalisasi alur kerja operasional.",
  },
  skipToContent: "Lewati ke konten utama",
  nav: {
    home: "Beranda",
    about: "Tentang",
    experience: "Pengalaman",
    projects: "Proyek",
    skills: "Keahlian",
    education: "Pendidikan",
    contact: "Kontak",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    switchThemeToDark: "Ubah ke Mode Gelap",
    switchThemeToLight: "Ubah ke Mode Terang",
    languageLabel: "Pilih bahasa",
  },
  hero: {
    eyebrow: "Human Resources Administrator & IT Support",
    greeting: "Halo, saya",
    headlineLine1: "Sabrian Eka",
    headlineLine2: "Putra.",
    pillars: ["Manusia", "Proses", "Data", "Teknologi"],
    intro:
      "Saya menghubungkan manusia, proses, data, dan teknologi agar operasional sehari-hari berjalan lebih rapi — memadukan fondasi administrasi HR, alur kerja HRIS/HRMS, IT support, serta latar belakang Sistem Informasi.",
    taglineLabel: "Catatan Pribadi",
    tagline: "Your expectations are my daily side quests.",
    location: "Bandar Lampung, Indonesia",
    primaryCta: "Lihat Pengalaman & Proyek",
    secondaryCta: "Terhubung di LinkedIn",
    portraitCaptionPlaceholder:
      "Foto potret sementara (placeholder editorial) — dapat diganti langsung di public/assets/profile/profile-active.webp",
    portraitCaptionReal: "Sabrian Eka Putra (Rian) — Bandar Lampung, Indonesia",
    portraitAltPlaceholder:
      "Potret pria profesional sementara sebagai placeholder bingkai profil sebelum Sabrian mengunggah foto aslinya",
    portraitAltReal: "Foto potret Sabrian Eka Putra (Rian)",
    currentRoleBadge: "HR Administrator · pramitalab.id",
  },
  about: {
    eyebrow: "01 / Tentang Saya",
    heading: "Saat operasional SDM bertemu sistem yang andal.",
    pullQuote:
      "Saya menghubungkan manusia, proses, data, dan teknologi agar operasional sehari-hari berjalan lebih baik.",
    paragraphs: [
      "Saya adalah lulusan S1 Sistem Informasi dari UIN Raden Intan Lampung dengan latar belakang multidisiplin di bidang administrasi sumber daya manusia (HR), IT support, operasional HRIS/HRMS, manajemen data, operasional pengembangan bisnis, dan perbaikan proses administrasi.",
      "Perjalanan kerja saya mencakup layanan kesehatan, administrasi statistik pemerintahan, pendidikan, operasional ekspansi ritel, serta layanan pelanggan. Di setiap lingkungan tersebut, saya belajar bahwa operasional yang efektif bergantung pada data yang akurat, sistem yang tertata, komunikasi yang jelas, dan kesediaan untuk menyelesaikan hambatan kerja sehari-hari.",
      "Saya menikmati proses memahami cara kerja sistem internal, menemukan celah efisiensi pada dokumentasi atau pengarsipan, serta menerapkan perangkat yang tepat — mulai dari HRMS dan platform e-filing hingga Excel, SQL, dan pelaporan visual — agar pekerjaan tim menjadi lebih akurat dan transparan.",
    ],
    metricsHeading: "Capaian Operasional Terverifikasi",
    metrics: [
      {
        id: "se2026-entities",
        value: "600+",
        label: "Entitas Pra-Daftar Didigitalisasi",
        context:
          "Pengumpulan data lapangan Sensus Ekonomi 2026 (SE2026) menggunakan aplikasi resmi BPS FASIH.",
      },
      {
        id: "bps-retention",
        value: "30%",
        label: "Peningkatan Akurasi Retensi Data",
        context:
          "Peningkatan akurasi retensi data administrasi melalui platform e-filing LPNK selama magang di BPS.",
      },
      {
        id: "bjf-archive",
        value: "82%",
        label: "Peningkatan Akurasi Arsip",
        context:
          "Peningkatan akurasi arsip administrasi melalui pengelolaan data terstruktur di Excel & Google Sheets pada Berkah Jaya Furniture.",
      },
      {
        id: "bjf-efficiency",
        value: "30%",
        label: "Efisiensi Proses Dokumentasi",
        context:
          "Peningkatan efisiensi proses dokumentasi melalui standardisasi alur kerja digital di Berkah Jaya Furniture.",
      },
    ],
    focusLabel: "Fokus Utama",
    focusItems: [
      "Administrasi HR & Data Karyawan",
      "Dukungan Alur Kerja HRIS / HRMS",
      "IT Support & Sistem Internal",
      "Pengarsipan Digital & Integritas Data",
      "Pelaporan & Analitik Operasional",
    ],
  },
  experience: {
    eyebrow: "02 / Pengalaman",
    heading: "Perjalanan Karier",
    subheading:
      "Tujuh pengalaman kerja terverifikasi di sektor layanan kesehatan, statistik nasional, ritel, administrasi bisnis, pendidikan, dan hiburan — disusun dari yang terbaru.",
    showDetails: "Lihat tanggung jawab",
    hideDetails: "Sembunyikan tanggung jawab",
    responsibilitiesLabel: "Tanggung Jawab & Hasil Utama",
    toolsLabel: "Sistem & Perangkat",
    items: [
      {
        id: "pramita-hr",
        role: "Human Resources Administrator",
        organization: "pramitalab.id",
        type: "Penuh Waktu",
        period: "Okt 2026 – Sekarang",
        location: "Bandar Lampung, Indonesia",
        workMode: "On-site",
        summary:
          "Menjalankan administrasi HR yang teliti, menjaga akurasi data karyawan, serta mengelola arsip digital pada layanan kesehatan sambil mendukung alur kerja HRMS dan troubleshooting teknis dasar.",
        responsibilities: [
          "Mengelola dokumentasi HR dan catatan kepegawaian karyawan secara menyeluruh.",
          "Menjaga akurasi, kerahasiaan, dan kepatuhan data karyawan terhadap aturan organisasi.",
          "Memelihara basis data karyawan terpusat menggunakan HRMS dan Microsoft Excel.",
          "Mengoptimalkan penataan dokumen serta alur kerja administrasi digital.",
          "Mendukung dokumen onboarding, korespondensi resmi, dan layanan pertanyaan administratif karyawan.",
          "Membantu pemeliharaan perangkat lunak HR dan troubleshooting teknis internal tingkat dasar.",
        ],
        tools: ["HRMS / HRIS", "Microsoft Excel", "Arsip Digital", "IT Troubleshooting"],
        image: imgs.workspace,
        imageAlt: "Ruang kerja modern yang rapi merepresentasikan administrasi HR dan arsip digital",
      },
      {
        id: "bps-se2026",
        role: "Petugas Sensus Ekonomi 2026 (SE2026)",
        organization: "Badan Pusat Statistik",
        type: "Musiman",
        period: "Jun 2026 – Agu 2026",
        location: "Lampung, Indonesia",
        workMode: "On-site",
        summary:
          "Melaksanakan pengumpulan data lapangan Sensus Ekonomi 2026 secara end-to-end dengan mendigitalisasi dan memverifikasi lebih dari 600 entitas rumah tangga dan usaha pra-daftar.",
        responsibilities: [
          "Melaksanakan pendataan lapangan menyeluruh menggunakan aplikasi resmi BPS FASIH.",
          "Mencatat dan mendigitalisasi profil demografi serta usaha lebih dari 600 entitas pra-daftar.",
          "Melakukan pemeriksaan silang dan verifikasi lapangan guna menjaga integritas, akurasi, dan kelengkapan data.",
          "Menerapkan keterampilan komunikasi dan wawancara terstruktur bersama rumah tangga dan pemilik usaha.",
          "Mengelola jadwal lapangan dan dokumentasi secara mandiri sesuai tenggat sensus.",
        ],
        tools: ["BPS FASIH", "Verifikasi Lapangan", "Digitalisasi Data"],
        image: imgs.dataAnalytics,
        imageAlt: "Verifikasi data terstruktur merepresentasikan operasi lapangan Sensus Ekonomi 2026",
      },
      {
        id: "bps-internship",
        role: "Analysis of Administrative Support and Internal Systems",
        organization: "Badan Pusat Statistik",
        type: "Magang",
        period: "Nov 2025 – Mei 2026",
        location: "Bandar Lampung, Indonesia",
        workMode: "Hibrida",
        summary:
          "Mengembangkan platform e-filing digital dokumen administrasi LPNK (+30% akurasi retensi data), memverifikasi aset inventaris internal, dan berkontribusi pada portal PPID.",
        responsibilities: [
          "Mengembangkan dan menerapkan sistem e-filing digital dokumen administrasi LPNK yang meningkatkan akurasi retensi data sebesar 30%.",
          "Mengelola dan memverifikasi aset inventaris internal LPNK menggunakan Microsoft Excel dan e-BMN.",
          "Menganalisis alur kerja surat-menyurat resmi serta merekomendasikan perbaikan prosedur untuk mempercepat respons administrasi.",
          "Berkontribusi pada pengelolaan konten dan struktur portal internal PPID.",
        ],
        tools: ["Sistem e-Filing", "e-BMN", "Microsoft Excel", "Portal PPID"],
        image: imgs.architectureSystems,
        imageAlt: "Struktur arsitektur sistem merepresentasikan sistem administrasi internal BPS",
      },
      {
        id: "tomoro-bd",
        role: "Business Development Operations",
        organization: "TOMORO COFFEE",
        type: "Penuh Waktu",
        period: "Okt 2024 – Okt 2025",
        location: "Lampung, Indonesia",
        workMode: "Hibrida",
        summary:
          "Menilai lokasi potensial ekspansi gerai di Lampung, mengelola survei lapangan, basis data lokasi strategis, negosiasi pemilik properti, serta kelengkapan dokumen sewa.",
        responsibilities: [
          "Melakukan survei dan penilaian lokasi usaha potensial serta memverifikasi ukuran dan data lapangan.",
          "Meneliti riwayat lokasi, status kepemilikan, dan potensi komersial setiap titik.",
          "Menyusun laporan survei, peta lokasi, dan dokumen pendukung secara komprehensif.",
          "Memelihara basis data terpusat untuk daftar lokasi strategis.",
          "Berkomunikasi dan bernegosiasi dengan pemilik properti serta memastikan kelengkapan dokumen sewa, kepemilikan, pajak, dan serah terima.",
        ],
        tools: ["Pemetaan Survei", "Basis Data Lokasi", "Koordinasi Pemangku Kepentingan", "Dokumentasi Legal"],
        image: imgs.operationsOffice,
        imageAlt: "Ruang operasional modern merepresentasikan penilaian lokasi pengembangan bisnis",
      },
      {
        id: "bjf-admin",
        role: "Administrative Support",
        organization: "Berkah Jaya Furniture",
        type: "Kontrak",
        period: "Nov 2023 – Sep 2024",
        location: "Bandar Lampung Raya",
        workMode: "Hibrida",
        summary:
          "Menata ulang data administrasi dan pelaporan menggunakan Excel dan Google Sheets, meningkatkan akurasi arsip sebesar 82% dan efisiensi dokumentasi sebesar 30%.",
        responsibilities: [
          "Mengoptimalkan pengelolaan data administrasi pada Microsoft Excel dan Google Sheets.",
          "Meningkatkan akurasi arsip sebesar 82% melalui standardisasi penamaan, indeksasi, dan validasi data.",
          "Meningkatkan efisiensi proses dokumentasi sebesar 30% melalui implementasi alur kerja digital.",
          "Menyusun laporan berbasis analisis dan visualisasi data untuk meningkatkan transparansi operasional.",
        ],
        tools: ["Microsoft Excel", "Google Sheets", "Pelaporan Visual", "Alur Kerja Digital"],
        image: imgs.workspace,
        imageAlt: "Meja kerja administrasi yang tertata merepresentasikan transformasi pengarsipan",
      },
      {
        id: "al-azhar-it",
        role: "IT Support",
        organization: "Al Azhar Islamic School Indonesia",
        type: "Magang",
        period: "Agu 2023 – Okt 2023",
        location: "Bandar Lampung Raya",
        workMode: "On-site",
        summary:
          "Mendukung operasional IT sekolah serta menerapkan sistem administrasi digital yang mempercepat input data akademik hingga 30%.",
        responsibilities: [
          "Menerapkan sistem administrasi digital yang mempercepat proses input data akademik hingga 30%.",
          "Melaksanakan pemeliharaan data rutin dan troubleshooting teknis dasar.",
          "Menganalisis alur kerja operasional dan merekomendasikan perbaikan sistem untuk efisiensi staf.",
        ],
        tools: ["IT Support", "Administrasi Digital", "Pemeliharaan Data", "Analisis Alur Kerja"],
        image: imgs.techInfrastructure,
        imageAlt: "Infrastruktur teknis merepresentasikan dukungan IT dan sistem sekolah",
      },
      {
        id: "trans-studio",
        role: "Frontliner & Data Entry",
        organization: "Trans Studio",
        type: "Paruh Waktu",
        period: "Okt 2022 – Apr 2023",
        location: "Bandar Lampung Raya",
        workMode: "On-site",
        summary:
          "Mengelola transaksi tiket POS, memantau data pengunjung dan wahana, serta mendukung inisiatif berbasis data untuk peningkatan kepuasan pengunjung sebesar 15%.",
        responsibilities: [
          "Mengelola penjualan tiket dan top-up kartu secara akurat melalui sistem POS.",
          "Memantau tingkat penggunaan wahana dan jumlah pengunjung serta mencatat data operasional harian.",
          "Berkolaborasi dengan tim operasional untuk menyajikan insight promosi berbasis data dan mendukung target peningkatan kepuasan pengunjung sebesar 15%.",
        ],
        tools: ["Sistem POS", "Data Entry", "Pelaporan Operasional"],
        image: imgs.operationsOffice,
        imageAlt: "Lingkungan operasional merepresentasikan layanan pengunjung dan entri data",
      },
    ],
  },
  projects: {
    eyebrow: "03 / Proyek Terpilih",
    heading: "Studi Kasus Sistem & Operasional",
    subheading:
      "Inisiatif nyata dari pengalaman kerja terverifikasi — dijelaskan secara profesional tanpa membuka informasi internal yang bersifat rahasia.",
    filters: [
      { id: "all", label: "Semua" },
      { id: "systems", label: "Sistem & e-Filing" },
      { id: "data-ops", label: "Data & Sensus" },
      { id: "hr-admin", label: "Administrasi & Laporan" },
      { id: "business-ops", label: "Operasional Bisnis" },
    ],
    openCaseStudy: "Baca studi kasus",
    modalClose: "Tutup studi kasus",
    labels: {
      context: "Konteks",
      problem: "Kebutuhan Operasional",
      role: "Peran Saya",
      approach: "Pendekatan & Eksekusi",
      outcome: "Hasil Terverifikasi",
      tools: "Perangkat & Sistem",
    },
    items: [
      {
        id: "bps-efiling-ppid",
        title: "Sistem e-Filing Digital LPNK & Dukungan Portal PPID",
        organization: "Badan Pusat Statistik",
        period: "Nov 2025 – Mei 2026",
        category: "systems",
        categoryLabel: "Sistem & e-Filing",
        tagline: "Pengarsipan elektronik terstruktur dan verifikasi aset inventaris untuk tata kelola administrasi instansi.",
        context:
          "Program magang pada fungsi Analisis Dukungan Administrasi dan Sistem Internal di Badan Pusat Statistik (Bandar Lampung).",
        problem:
          "Dokumen surat-menyurat, arsip administrasi, dan pencatatan inventaris internal membutuhkan ketertelusuran digital yang lebih kuat serta pencarian yang lebih cepat.",
        role: "Peserta Magang Dukungan Administrasi & Sistem Internal",
        approach:
          "Merancang dan menerapkan struktur e-filing digital untuk dokumen LPNK, memverifikasi aset inventaris dengan Excel dan e-BMN, memetakan hambatan alur surat, serta berkontribusi pada portal internal PPID.",
        outcome:
          "Meningkatkan akurasi retensi data administrasi sebesar 30% dan menghasilkan rekomendasi prosedur untuk mempercepat respons administrasi.",
        tools: ["e-Filing Digital", "e-BMN", "Microsoft Excel", "Portal PPID", "Analisis Alur Kerja"],
        image: imgs.architectureSystems,
        imageAlt: "Garis arsitektur rapi melambangkan sistem pengarsipan digital terstruktur",
      },
      {
        id: "bps-se2026-field",
        title: "Digitalisasi Data Lapangan Sensus Ekonomi 2026 (SE2026)",
        organization: "Badan Pusat Statistik",
        period: "Jun 2026 – Agu 2026",
        category: "data-ops",
        categoryLabel: "Data & Sensus",
        tagline: "Wawancara lapangan, verifikasi silang, dan digitalisasi akurat untuk lebih dari 600 entitas pra-daftar.",
        context:
          "Operasi lapangan Sensus Ekonomi 2026 di Provinsi Lampung menggunakan aplikasi resmi BPS FASIH.",
        problem:
          "Pendataan demografi dan profil usaha berskala besar membutuhkan verifikasi konsisten di lapangan agar bebas dari kekosongan atau ketidaksesuaian data dalam tenggat ketat.",
        role: "Petugas Sensus Ekonomi 2026",
        approach:
          "Menyusun rute cakupan harian secara mandiri, melaksanakan wawancara terstruktur bersama rumah tangga dan pelaku usaha, serta memverifikasi setiap isian di aplikasi BPS FASIH sebelum sinkronisasi.",
        outcome:
          "Berhasil mencatat, memverifikasi, dan mendigitalisasi lebih dari 600 entitas pra-daftar tepat waktu dengan integritas data yang terjaga.",
        tools: ["BPS FASIH", "Verifikasi Data", "Operasi Lapangan", "Wawancara Terstruktur"],
        image: imgs.dataAnalytics,
        imageAlt: "Meja analitik data melambangkan digitalisasi Sensus Ekonomi 2026",
      },
      {
        id: "bjf-archive-reporting",
        title: "Standardisasi Arsip & Pelaporan Visual Operasional",
        organization: "Berkah Jaya Furniture",
        period: "Nov 2023 – Sep 2024",
        category: "hr-admin",
        categoryLabel: "Administrasi & Laporan",
        tagline: "Mengubah spreadsheet terpisah menjadi arsip akurat dan laporan visual yang transparan.",
        context:
          "Peran kontrak Administrative Support yang menangani pencatatan harian dan pelaporan operasional di Bandar Lampung Raya.",
        problem:
          "Pencatatan manual memicu arsip yang tidak seragam serta proses penyusunan dokumentasi yang lambat antar tim.",
        role: "Administrative Support",
        approach:
          "Menata ulang templat Excel dan Google Sheets dengan aturan penamaan dan validasi seragam, menerapkan alur kerja dokumentasi digital, serta menyusun ringkasan laporan visual.",
        outcome:
          "Meningkatkan akurasi arsip sebesar 82% dan efisiensi proses dokumentasi sebesar 30%, mendorong transparansi operasional.",
        tools: ["Microsoft Excel", "Google Sheets", "Visualisasi Data", "Alur Kerja Digital"],
        image: imgs.workspace,
        imageAlt: "Meja kerja minimalis melambangkan alur kerja spreadsheet dan dokumentasi yang rapi",
      },
      {
        id: "al-azhar-academic-admin",
        title: "Alur Kerja Administrasi Digital Akademik",
        organization: "Al Azhar Islamic School Indonesia",
        period: "Agu 2023 – Okt 2023",
        category: "systems",
        categoryLabel: "Sistem & e-Filing",
        tagline: "Mempercepat input data akademik dan pemeliharaan IT internal pada lingkungan sekolah.",
        context:
          "Magang on-site sebagai IT Support yang mendampingi staf administrasi akademik dan sistem harian sekolah.",
        problem:
          "Input data akademik yang masih berulang secara manual memperlambat pemrosesan dan menambah beban pemeliharaan data.",
        role: "IT Support (Magang)",
        approach:
          "Memetakan proses input akademik yang berjalan, membantu implementasi sistem administrasi digital, menjalankan pemeliharaan data berkala, serta menyusun rekomendasi perbaikan sistem.",
        outcome:
          "Mempercepat proses input data akademik hingga 30% dengan keandalan alur kerja harian yang lebih baik.",
        tools: ["Administrasi Digital", "IT Support", "Pemeliharaan Data", "Pemetaan Proses"],
        image: imgs.techInfrastructure,
        imageAlt: "Lingkungan teknis rapi melambangkan dukungan infrastruktur IT sekolah",
      },
      {
        id: "tomoro-location-db",
        title: "Survei Lokasi Strategis & Basis Data Ekspansi Gerai",
        organization: "TOMORO COFFEE",
        period: "Okt 2024 – Okt 2025",
        category: "business-ops",
        categoryLabel: "Operasional Bisnis",
        tagline: "Penilaian titik lokasi menyeluruh, basis data lokasi strategis, dan verifikasi dokumen sewa.",
        context:
          "Peran penuh waktu Business Development Operations untuk mendukung ekspansi gerai ritel di Lampung.",
        problem:
          "Keputusan pembukaan lokasi membutuhkan pengukuran fisik terverifikasi, riwayat kepemilikan, kelengkapan dokumen pajak/sewa, dan laporan survei yang mudah dibandingkan.",
        role: "Business Development Operations",
        approach:
          "Melaksanakan survei lapangan, menyusun peta dan laporan penilaian terstruktur, mengelola basis data lokasi potensial, serta mengoordinasikan dokumen sewa dan serah terima bersama pemilik properti.",
        outcome:
          "Menyediakan data lokasi terverifikasi dan kelengkapan dokumen legal/serah terima guna mendukung keputusan ekspansi.",
        tools: ["Basis Data Lokasi", "Laporan Survei", "Pemetaan", "Kepatuhan Dokumen Sewa"],
        image: imgs.operationsOffice,
        imageAlt: "Ruang kerja kolaboratif melambangkan analisis lokasi pengembangan bisnis",
      },
    ],
  },
  skills: {
    eyebrow: "04 / Keahlian & Perangkat",
    heading: "Kompetensi Berbasis Praktik Nyata",
    subheading:
      "Dikelompokkan berdasarkan domain kerja dengan tingkat pengalaman yang jujur — tanpa persentase keahlian buatan.",
    levelLegend: {
      practiced: "Berpengalaman dalam praktik",
      familiar: "Familier digunakan",
      developing: "Sedang dikembangkan",
    },
    groups: [
      {
        id: "hr-admin",
        title: "Human Resources & Administrasi",
        subtitle: "Pengelolaan data karyawan, alur kerja HRMS/HRIS, onboarding, dan kepatuhan dokumen.",
        skills: [
          { name: "HR Administration", level: "practiced" },
          { name: "Operasional HRMS / HRIS", level: "practiced" },
          { name: "Data & Berkas Kepegawaian", level: "practiced" },
          { name: "Dokumentasi Digital & e-Filing", level: "practiced" },
          { name: "Optimalisasi Alur Administrasi", level: "practiced" },
          { name: "Dukungan Administrasi Karyawan", level: "practiced" },
        ],
      },
      {
        id: "it-support",
        title: "IT & Dukungan Teknis",
        subtitle: "Menjaga keandalan perangkat lunak internal, workstation, dan perangkat kerja harian.",
        skills: [
          { name: "Troubleshooting Hardware & Software", level: "practiced" },
          { name: "Technical Support", level: "practiced" },
          { name: "Pemeliharaan Sistem", level: "practiced" },
          { name: "Optimalisasi Perangkat Digital", level: "practiced" },
          { name: "Dasar Infrastruktur IT", level: "familiar" },
        ],
      },
      {
        id: "data-analytics",
        title: "Analisis & Visualisasi Data",
        subtitle: "Mengolah catatan operasional menjadi data bersih dan laporan siap baca.",
        skills: [
          { name: "Microsoft Excel", level: "practiced" },
          { name: "Google Sheets", level: "practiced" },
          { name: "Pengumpulan & Verifikasi Data", level: "practiced" },
          { name: "Data Entry & Integritas Data", level: "practiced" },
          { name: "Visualisasi Data", level: "familiar" },
          { name: "Looker Studio", level: "familiar" },
          { name: "Power BI", level: "developing" },
        ],
      },
      {
        id: "system-analysis",
        title: "Rekayasa Perangkat Lunak & Analisis Sistem",
        subtitle: "Pemodelan Sistem Informasi serta fondasi pengembangan aplikasi praktis.",
        skills: [
          { name: "Perancangan Sistem & Kebutuhan", level: "familiar" },
          { name: "Flowchart", level: "practiced" },
          { name: "Entity Relationship Diagram (ERD)", level: "familiar" },
          { name: "Use Case Diagram", level: "familiar" },
          { name: "Pengembangan Web CRUD", level: "familiar" },
        ],
      },
      {
        id: "databases",
        title: "Manajemen Basis Data",
        subtitle: "Pemodelan data relasional dan penulisan kueri terstruktur.",
        skills: [
          { name: "Structured Query Language (SQL)", level: "familiar" },
          { name: "MySQL", level: "familiar" },
          { name: "SQL Server", level: "developing" },
          { name: "PostgreSQL", level: "developing" },
        ],
      },
      {
        id: "tools",
        title: "Perangkat & Produktivitas",
        subtitle: "Kolaborasi harian, dokumentasi, desain antarmuka, dan kontrol versi.",
        skills: [
          { name: "Microsoft Office", level: "practiced" },
          { name: "Google Workspace", level: "practiced" },
          { name: "Notion", level: "practiced" },
          { name: "GitHub", level: "familiar" },
          { name: "Figma", level: "familiar" },
        ],
      },
    ],
  },
  education: {
    eyebrow: "05 / Pendidikan & Kredensial",
    heading: "Latar Akademik, Kepemimpinan & Sertifikasi",
    university: "UIN Raden Intan Lampung",
    degree: "Sarjana (S1) Sistem Informasi",
    period: "2020 – 2025",
    location: "Bandar Lampung, Indonesia",
    narrative: [
      "Membangun fondasi lintas disiplin dalam analisis sistem, basis data, proses bisnis, dan penerapan teknologi informasi.",
      "Melalui organisasi kemahasiswaan dan koordinasi pengabdian masyarakat, mengasah kemampuan koordinasi tim, pengelolaan acara, komunikasi, serta kolaborasi menuju target bersama.",
    ],
    campusAlt: "Perpustakaan dan arsitektur akademik yang merepresentasikan studi Sistem Informasi",
    leadershipHeading: "Kepemimpinan & Organisasi",
    leadership: [
      {
        role: "Kepala Divisi Acara (Head of Events Division)",
        organization: "Himpunan Mahasiswa Sistem Informasi",
        period: "Organisasi Kampus",
        description:
          "Merencanakan dan mengoordinasikan rangkaian program kerja himpunan, jadwal lintas divisi, serta pelaksanaan kegiatan.",
      },
      {
        role: "Koordinator Program Pengabdian Masyarakat",
        organization: "KKN 2022 — UIN Raden Intan Lampung",
        period: "2022",
        description:
          "Memimpin tim mahasiswa dalam mengoordinasikan program berbasis masyarakat, komunikasi warga, dan pelaksanaan kegiatan lapangan.",
      },
    ],
    languagesHeading: "Bahasa",
    languages: [
      { name: "Bahasa Indonesia", proficiency: "Penutur Asli (Native)" },
      { name: "Bahasa Inggris", proficiency: "Menengah (TOAFL EPT-510)" },
    ],
    certificationsHeading: "Sertifikasi & Pengembangan Profesional",
    certificationsSubheading:
      "Sembilan sertifikasi terverifikasi di bidang data, AI, SQL, Python, dasar frontend, kemampuan bahasa, dan kompetensi kerja.",
    viewCertificate: "Lihat detail",
    certModalNote:
      "Pindaian sertifikat resmi dapat ditambahkan kapan saja tanpa mengubah tata letak ini. Seluruh tahun dan penerbit sesuai catatan terverifikasi.",
    certifications: [
      {
        id: "cert-gnik-2026",
        title:
          "Digital Disruption & Transformation, Social Influence, Emotional Intelligence, Digital Literacy, Adaptability, Self-Efficacy, Emotional Resilience & Integrity at Work",
        issuer: "Gerakan Nasional Indonesia Kompeten (GNIK)",
        year: "2026",
        category: "Kompetensi Kerja",
        summary:
          "Sertifikasi kompetensi profesional mencakup literasi digital, adaptabilitas, kecerdasan emosional, ketangguhan, dan integritas kerja.",
      },
      {
        id: "cert-toafl-2026",
        title: "TOAFL EPT-510",
        issuer: "Pusat Pengembangan Bahasa UIN Raden Intan Lampung",
        year: "2026",
        category: "Kemampuan Bahasa",
        summary: "Skor terverifikasi English Proficiency Test (EPT) 510 dari UIN Raden Intan Lampung.",
      },
      {
        id: "cert-bps-se2026",
        title: "MOOC Pelatihan Petugas SE2026",
        issuer: "Badan Pusat Statistik",
        year: "2026",
        category: "Sensus & Operasi Data",
        summary:
          "Pelatihan resmi Badan Pusat Statistik mengenai metodologi Sensus Ekonomi 2026, standar wawancara, dan pendataan digital FASIH.",
      },
      {
        id: "cert-dicoding-fabric",
        title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
        issuer: "Dicoding",
        year: "2026",
        category: "Data Science",
        summary: "Penerapan alur kerja data science dan dasar analitik menggunakan Microsoft Fabric.",
      },
      {
        id: "cert-dicoding-ds",
        title: "Belajar Dasar Data Science",
        issuer: "Dicoding",
        year: "2026",
        category: "Data Science",
        summary: "Konsep dasar data science, alur analisis, dan pemecahan masalah berbasis data.",
      },
      {
        id: "cert-dicoding-ai",
        title: "Belajar Dasar AI",
        issuer: "Dicoding",
        year: "2026",
        category: "Kecerdasan Buatan",
        summary: "Prinsip inti kecerdasan buatan, konsep machine learning, dan penerapannya secara bertanggung jawab.",
      },
      {
        id: "cert-dicoding-python",
        title: "Memulai Pemrograman dengan Python",
        issuer: "Dicoding",
        year: "2026",
        category: "Pemrograman",
        summary: "Dasar pemrograman Python terstruktur untuk pengolahan data dan skrip otomatisasi.",
      },
      {
        id: "cert-dicoding-sql",
        title: "Belajar Dasar Structured Query Language (SQL)",
        issuer: "Dicoding",
        year: "2026",
        category: "Basis Data",
        summary: "Dasar basis data relasional, kueri, penyaringan, serta pengelolaan data terstruktur dengan SQL.",
      },
      {
        id: "cert-myskill-fe",
        title: "Introduction to Frontend",
        issuer: "MySkill",
        year: "2023",
        category: "Dasar Web",
        summary: "Prinsip dasar antarmuka web meliputi HTML, CSS, dan struktur frontend.",
      },
    ],
  },
  contact: {
    eyebrow: "06 / Kontak",
    heading: "Mari Terhubung",
    subheading:
      "Terbuka untuk diskusi seputar Administrasi HR, operasional HRIS/HRMS, IT Support, dan perbaikan proses administrasi berbasis data.",
    directChannelHeading: "Saluran Profesional Utama",
    linkedInCta: "Kunjungi Profil LinkedIn",
    linkedInSub: "linkedin.com/in/sabrianeka",
    locationLabel: "Berdomisili di",
    locationValue: "Bandar Lampung, Lampung, Indonesia",
    availabilityLabel: "Fokus",
    availabilityValue: "Administrasi HR · HRIS/HRMS · IT Support · Operasional Data",
    formHeading: "Susun Ringkasan Pesan",
    formHonestNote:
      "Portofolio ini bersifat statis tanpa server backend. Tombol kirim akan memvalidasi dan menyiapkan format pesan rapi agar Anda dapat menyalinnya langsung ke LinkedIn — tidak ada data yang dikirim ke server pihak ketiga.",
    fields: {
      name: "Nama Anda",
      namePlaceholder: "mis. Nadia Pratama",
      email: "Email Anda",
      emailPlaceholder: "mis. nadia@perusahaan.com",
      subject: "Topik / Posisi",
      subjectPlaceholder: "mis. Peluang HRIS & Administrasi HR",
      message: "Pesan",
      messagePlaceholder: "Ceritakan singkat mengenai peran, tim, atau topik kolaborasi...",
    },
    errors: {
      nameRequired: "Mohon masukkan nama Anda (minimal 2 karakter).",
      emailInvalid: "Mohon masukkan alamat email yang valid.",
      subjectRequired: "Mohon masukkan topik atau subjek singkat.",
      messageTooShort: "Mohon tulis minimal 15 karakter agar pesan Anda jelas.",
    },
    submitButton: "Siapkan Ringkasan Pesan",
    briefReadyHeading: "Ringkasan pesan siap dikirim",
    briefHonestExplanation:
      "Pesan belum dikirim otomatis. Salin ringkasan di bawah ini lalu tempelkan pada pesan LinkedIn untuk Sabrian.",
    copyMessageButton: "Salin Pesan",
    copiedFeedback: "Berhasil disalin",
    openLinkedInWithBrief: "Buka LinkedIn",
    openEmailClient: "Buka Draf Email",
    resetForm: "Ubah Pesan",
  },
  footer: {
    rights: "Hak cipta dilindungi.",
    backToTop: "Kembali ke atas",
    tagline: "Your expectations are my daily side quests.",
  },
};
