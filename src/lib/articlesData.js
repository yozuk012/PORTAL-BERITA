// src/lib/articlesData.js

export const articlesData = [
  {
    id: 1,
    title: "Parlemen Sahkan RUU Energi Terbarukan dengan Target 2030",
    category: "Politik",
    author: "Rina Hartati",
    excerpt: "Dewan Perwakilan Rakyat resmi mengesahkan RUU Energi Terbarukan yang menargetkan 35% bauran energi bersih pada 2030. Kebijakan ini dinilai sebagai tonggak penting transisi energi nasional.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "08:30",
    readTime: "5 menit",
    url: "/berita/parlemen-sahkan-ruu-energi-terbarukan",
    featured: true,
  },
  {
    id: 2,
    title: "Bank Indonesia Pertahankan Suku Bunga Acuan di 5,75%",
    category: "Ekonomi",
    author: "Budi Santoso",
    excerpt: "BI memutuskan mempertahankan suku bunga acuan BI Rate di level 5,75% untuk menjaga stabilitas rupiah di tengah ketidakpastian global. Gubernur BI menegaskan kebijakan moneter tetap akomodatif.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "09:15",
    readTime: "4 menit",
    url: "/berita/bi-pertahankan-suku-bunga-acuan",
    featured: false,
  },
  {
    id: 3,
    title: "Startup Lokal Luncurkan Platform AI untuk UMKM",
    category: "Teknologi",
    author: "Andi Wijaya",
    excerpt: "Sebuah startup teknologi asal Bandung meluncurkan platform berbasis kecerdasan buatan yang dirancang khusus untuk membantu UMKM mengelola inventori dan pemasaran digital secara otomatis.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "10:00",
    readTime: "3 menit",
    url: "/berita/startup-lokal-luncurkan-platform-ai",
    featured: true,
  },
  {
    id: 4,
    title: "Festival Film Indonesia 2026 Pecahkan Rekor Penonton",
    category: "Budaya",
    author: "Sari Dewi",
    excerpt: "Festival Film Indonesia 2026 mencatatkan rekor jumlah penonton tertinggi dengan lebih dari 150 ribu pengunjung selama seminggu penyelenggaraan. Film indie mendominasi kategori penghargaan.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "11:45",
    readTime: "4 menit",
    url: "/berita/festival-film-indonesia-2026-pecahkan-rekor",
    featured: false,
  },
  {
    id: 5,
    title: "Pemerintah Umumkan Paket Insentif Fiskal untuk Industri Hijau",
    category: "Ekonomi",
    author: "Diana Putri",
    excerpt: "Kementerian Keuangan mengumumkan paket insentif fiskal senilai Rp 15 triliun untuk mendorong investasi di sektor industri hijau. Insentif berupa tax holiday dan percepatan depresiasi.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "13:20",
    readTime: "6 menit",
    url: "/berita/pemerintah-umumkan-insentif-industri-hijau",
    featured: true,
  },
  {
    id: 6,
    title: "Kementerian Komunikasi Rilis Regulasi Baru Platform Digital",
    category: "Politik",
    author: "Fajar Nugroho",
    excerpt: "Kementerian Komunikasi dan Digital merilis regulasi baru yang mengatur tata kelola platform digital, termasuk kewajiban transparansi algoritma dan perlindungan data pengguna.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "14:00",
    readTime: "5 menit",
    url: "/berita/kominfo-rilis-regulasi-platform-digital",
    featured: false,
  },
  {
    id: 7,
    title: "Infrastruktur 5G Meluas ke 50 Kota Besar Indonesia",
    category: "Teknologi",
    author: "Rizki Pratama",
    excerpt: "Operator telekomunikasi mengumumkan ekspansi jaringan 5G yang kini menjangkau 50 kota besar di Indonesia. Cakupan ini diharapkan mendorong pertumbuhan ekonomi digital di daerah.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "15:30",
    readTime: "4 menit",
    url: "/berita/infrastruktur-5g-meluas-50-kota",
    featured: false,
  },
  {
    id: 8,
    title: "Museum Nasional Buka Pameran Arsip Digital Kolonial",
    category: "Budaya",
    author: "Maya Anggraini",
    excerpt: "Museum Nasional Indonesia membuka pameran arsip digital era kolonial yang menampilkan ribuan dokumen langka dalam format digital interaktif. Pameran ini dapat diakses secara daring.",
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80",
    date: "2026-12-04",
    time: "16:45",
    readTime: "3 menit",
    url: "/berita/museum-nasional-pameran-arsip-digital",
    featured: false,
  },
];

export const categories = ["Semua", "Politik", "Ekonomi", "Teknologi", "Budaya"];

export const getArticlesByCategory = (category) => {
  if (category === "Semua" || !category) {
    return articlesData;
  }
  return articlesData.filter((article) => article.category === category);
};

export const searchArticles = (query) => {
  if (!query || query.trim() === "") {
    return articlesData;
  }
  const lowerQuery = query.toLowerCase();
  return articlesData.filter(
    (article) =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.excerpt.toLowerCase().includes(lowerQuery) ||
      article.author.toLowerCase().includes(lowerQuery) ||
      article.category.toLowerCase().includes(lowerQuery)
  );
};

export const getFeaturedArticles = () => {
  return articlesData.filter((article) => article.featured);
};

export const getArticleById = (id) => {
  return articlesData.find((article) => article.id === id);
};