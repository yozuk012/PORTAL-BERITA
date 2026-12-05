// src/components/homepage_sections/QuickReadModalSection.jsx

"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiX,
  FiShare2,
  FiLink,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiUser,
  FiClock,
  FiCalendar,
  FiEye,
  FiHome,
  FiCopy,
  FiExternalLink,
} from "react-icons/fi";
import {
  FaTwitter,
  FaFacebookF,
  FaWhatsapp,
  FaTelegramPlane,
  FaLinkedinIn,
} from "react-icons/fa";
import {
  cn,
  getCategoryColor,
  formatDate,
  getRelativeTime,
} from "@/lib/styleHelpers";
import { getCategoryFallback, getAuthorAvatarFallback } from "@/lib/svgFallback";
import { useQuickReadModal } from "@/hooks/useQuickReadModal";

/**
 * QuickReadModalSection - Komponen UI Modal Baca Cepat KRONIK
 * Modal reader untuk membaca artikel tanpa meninggalkan halaman
 *
 * @param {Object} props
 * @param {Array} props.articles - Daftar artikel yang tersedia untuk dibaca
 * @param {number} props.initialArticleId - ID artikel awal untuk dibuka
 * @param {Function} props.onClose - Callback saat modal ditutup
 */
export default function QuickReadModalSection({
  articles = [],
  initialArticleId = null,
  onClose,
}) {
  const {
    isOpen,
    currentArticle,
    currentIndex,
    isLoading,
    isCopied,
    isShareMenuOpen,
    shareLinks,
    hasPrevious,
    hasNext,
    previousArticle,
    nextArticle,
    openModal,
    closeModal,
    goToPrevious,
    goToNext,
    copyLink,
    toggleShareMenu,
    closeShareMenu,
    getModalClasses,
    getOverlayClasses,
    getContentClasses,
    getProgressIndicator,
  } = useQuickReadModal({
    articles,
    enableKeyboardNavigation: true,
    enableReadHistory: true,
    onClose,
  });

  useEffect(() => {
    if (initialArticleId !== null) {
      openModal(initialArticleId);
    }
  }, [initialArticleId, openModal]);

  // Handle overlay click to close
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  // Handle share button click
  const handleShareClick = (platform) => {
    const url = shareLinks[platform];
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer,width=600,height=500");
      closeShareMenu();
    }
  };

  // Share platforms config
  const sharePlatforms = [
    { key: "twitter", label: "Twitter", icon: FaTwitter, color: "bg-sky-400" },
    { key: "facebook", label: "Facebook", icon: FaFacebookF, color: "bg-blue-600" },
    { key: "whatsapp", label: "WhatsApp", icon: FaWhatsapp, color: "bg-emerald-500" },
    { key: "telegram", label: "Telegram", icon: FaTelegramPlane, color: "bg-sky-500" },
    { key: "linkedin", label: "LinkedIn", icon: FaLinkedinIn, color: "bg-blue-700" },
  ];

  if (!isOpen || !currentArticle) {
    return null;
  }

  return (
    <div
      className={getModalClasses()}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-read-title"
    >
      {/* Overlay */}
      <div className={getOverlayClasses()}></div>

      {/* Modal Content */}
      <div className={getContentClasses()}>
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-amber-400 border-b-4 border-black">
          {/* Left: Progress + Category */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Progress Indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(251,191,36,1)]">
              <FiEye className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-xs font-black">
                {getProgressIndicator()}
              </span>
            </div>

            {/* Category Badge */}
            <span
              className={cn(
                "inline-flex items-center px-3 py-1.5 text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                getCategoryColor(currentArticle.category)
              )}
            >
              {currentArticle.category}
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Copy Link Button */}
            <button
              type="button"
              onClick={copyLink}
              className={cn(
                "flex h-10 w-10 items-center justify-center bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-black",
                isCopied && "bg-emerald-400"
              )}
              aria-label={isCopied ? "Tautan berhasil disalin" : "Salin tautan berita"}
              title="Salin tautan"
            >
              {isCopied ? (
                <FiCheck className="h-4 w-4 text-black" />
              ) : (
                <FiCopy className="h-4 w-4 text-black" />
              )}
            </button>

            {/* Share Button */}
            <div className="relative" data-share-menu>
              <button
                type="button"
                onClick={toggleShareMenu}
                className="flex h-10 w-10 items-center justify-center bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-black"
                aria-label="Bagikan artikel"
                aria-expanded={isShareMenuOpen}
                aria-haspopup="true"
                title="Bagikan"
              >
                <FiShare2 className="h-4 w-4 text-black" />
              </button>

              {/* Share Menu Dropdown */}
              {isShareMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-56 bg-white border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] z-30"
                  role="menu"
                >
                  <div className="p-2 border-b-2 border-black bg-amber-50">
                    <p className="text-xs font-black text-black">
                      Bagikan ke
                    </p>
                  </div>
                  <div className="p-2 space-y-1">
                    {sharePlatforms.map((platform) => {
                      const Icon = platform.icon;
                      return (
                        <button
                          key={platform.key}
                          type="button"
                          onClick={() => handleShareClick(platform.key)}
                          className="w-full flex items-center gap-3 px-3 py-2 hover:bg-amber-50 border-2 border-transparent hover:border-black transition-all text-left focus:outline-none focus:ring-2 focus:ring-amber-400"
                          role="menuitem"
                        >
                          <span
                            className={cn(
                              "flex h-8 w-8 items-center justify-center border-2 border-black",
                              platform.color
                            )}
                          >
                            <Icon className="h-4 w-4 text-white" />
                          </span>
                          <span className="text-sm font-bold text-black">
                            {platform.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              className="flex h-10 w-10 items-center justify-center bg-black text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(251,191,36,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400"
              aria-label="Tutup pembaca cepat"
              title="Tutup (Esc)"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <div className="flex items-center gap-3 px-6 py-4 bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <div className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm font-bold text-black">
                  Memuat artikel...
                </span>
              </div>
            </div>
          )}

          {!isLoading && currentArticle && (
            <article>
              {/* Article Header */}
              <header className="mb-6">
                <h2
                  id="quick-read-title"
                  className="text-2xl sm:text-3xl lg:text-4xl font-black text-black dark:text-white leading-tight mb-4"
                >
                  {currentArticle.title}
                </h2>

                {/* Author & Meta */}
                <div className="flex items-center gap-4 flex-wrap pb-4 border-b-4 border-black">
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <Image
                        src={getAuthorAvatarFallback(currentArticle.author)}
                        alt={currentArticle.author}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-black text-black dark:text-white">
                        {currentArticle.author}
                      </p>
                      <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        Redaksi KRONIK
                      </p>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center gap-3 flex-wrap text-xs font-bold text-gray-700 dark:text-gray-300 ml-auto">
                    <span className="flex items-center gap-1.5 px-2 py-1 bg-white dark:bg-gray-800 border-2 border-black">
                      <FiCalendar className="h-3 w-3" />
                      {formatDate(currentArticle.date, { withYear: true })}
                    </span>
                    <span className="flex items-center gap-1.5 px-2 py-1 bg-white dark:bg-gray-800 border-2 border-black">
                      <FiClock className="h-3 w-3" />
                      {currentArticle.readTime}
                    </span>
                  </div>
                </div>
              </header>

              {/* Featured Image */}
              <div className="relative w-full h-64 sm:h-80 lg:h-96 mb-6 overflow-hidden border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
                <Image
                  src={
                    currentArticle.image ||
                    getCategoryFallback(
                      currentArticle.category,
                      currentArticle.title
                    )
                  }
                  alt={currentArticle.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 900px"
                  priority
                />
                {/* Image Caption */}
                <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-black/80 backdrop-blur-sm">
                  <p className="text-xs font-medium text-white">
                    Foto: Koleksi Editorial KRONIK / Ilustrasi
                  </p>
                </div>
              </div>

              {/* Article Body */}
              <div className="prose prose-lg max-w-none">
                {/* Lead Paragraph */}
                <p className="text-base sm:text-lg font-bold text-black dark:text-white leading-relaxed mb-4 first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:float-left first-letter:leading-none first-letter:text-amber-400 first-letter:border-2 first-letter:border-black first-letter:px-2 first-letter:bg-black first-letter:text-amber-400">
                  {currentArticle.excerpt}
                </p>

                {/* Simulated Full Content */}
                <div className="space-y-4 text-sm sm:text-base font-medium text-gray-800 dark:text-gray-200 leading-relaxed">
                  <p>
                    Dalam perkembangan terbaru yang diamati oleh meja redaksi
                    KRONIK, isu ini menjadi sorotan utama para pengamat dan
                    pemangku kepentingan. Beberapa poin krusial mulai terungkap
                    setelah dilakukan penelusuran mendalam terhadap dokumen
                    resmi dan pernyataan para narasumber.
                  </p>

                  <p>
                    Dampak dari kebijakan ini diperkirakan akan terasa dalam
                    beberapa bulan ke depan, terutama bagi kelompok masyarakat
                    yang terdampak langsung. Para analis memproyeksikan adanya
                    perubahan signifikan pada pola konsumsi, investasi, maupun
                    perilaku publik secara umum.
                  </p>

                  <blockquote className="relative pl-6 py-4 my-6 bg-amber-50 dark:bg-gray-800 border-l-8 border-amber-400 border-y-2 border-r-2 border-black">
                    <p className="text-base sm:text-lg font-black italic text-black dark:text-white">
                      "Ini adalah momen penting yang akan menentukan arah
                      kebijakan publik dalam lima tahun ke depan. Kita perlu
                      memantau implementasinya dengan saksama."
                    </p>
                    <footer className="mt-2 text-xs font-bold text-gray-700 dark:text-gray-300">
                      — Pengamat Kebijakan Publik
                    </footer>
                  </blockquote>

                  <p>
                    Sementara itu, respons dari berbagai kalangan masih beragam.
                    Sebagian pihak menyambut positif langkah ini sebagai upaya
                    perbaikan yang telah lama dinantikan, sementara yang lain
                    menyuarakan kekhawatiran terkait implementasi di lapangan.
                    KRONIK akan terus memantau perkembangan isu ini dan
                    menghadirkan laporan lanjutan kepada para pembaca.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
                    {[
                      { label: "Dampak", value: "Signifikan" },
                      { label: "Cakupan", value: "Nasional" },
                      { label: "Status", value: "Bergulir" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="p-4 bg-white dark:bg-gray-800 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                      >
                        <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className="text-lg font-black text-black dark:text-white mt-1">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p>
                    Pembaca dapat mengikuti perkembangan isu ini melalui kanal
                    kategori{" "}
                    <span
                      className={cn(
                        "inline-block px-2 py-0.5 text-xs font-black border border-black",
                        getCategoryColor(currentArticle.category)
                      )}
                    >
                      {currentArticle.category}
                    </span>{" "}
                    di portal KRONIK. Liputan lanjutan akan dipublikasikan
                    seiring dengan perkembangan yang terjadi.
                  </p>
                </div>

                {/* Tags */}
                <div className="mt-8 pt-6 border-t-4 border-black">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black text-black dark:text-white uppercase tracking-wider">
                      Topik terkait:
                    </span>
                    {[currentArticle.category, "Analisis", "Kebijakan"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs font-bold bg-white dark:bg-gray-800 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                        >
                          #{tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="mt-8 pt-6 border-t-4 border-black">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Previous Article */}
                  {hasPrevious && previousArticle ? (
                    <button
                      type="button"
                      onClick={goToPrevious}
                      className="group flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 text-left focus:outline-none focus:ring-4 focus:ring-amber-400"
                      aria-label={`Artikel sebelumnya: ${previousArticle.title}`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-amber-400 border-2 border-black group-hover:rotate-[-10deg] transition-transform">
                        <FiChevronLeft className="h-5 w-5 text-black" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Sebelumnya
                        </p>
                        <p className="text-sm font-black text-black dark:text-white line-clamp-2 leading-tight mt-1">
                          {previousArticle.title}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 p-4 bg-gray-100 dark:bg-gray-800 border-4 border-black border-dashed opacity-50">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-gray-300 dark:bg-gray-700 border-2 border-black">
                        <FiChevronLeft className="h-5 w-5 text-gray-500" />
                      </div>
                      <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                        Tidak ada artikel sebelumnya
                      </p>
                    </div>
                  )}

                  {/* Next Article */}
                  {hasNext && nextArticle ? (
                    <button
                      type="button"
                      onClick={goToNext}
                      className="group flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 text-left focus:outline-none focus:ring-4 focus:ring-amber-400"
                      aria-label={`Artikel berikutnya: ${nextArticle.title}`}
                    >
                      <div className="min-w-0 flex-1 text-right">
                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-600 dark:text-gray-400">
                          Selanjutnya
                        </p>
                        <p className="text-sm font-black text-black dark:text-white line-clamp-2 leading-tight mt-1">
                          {nextArticle.title}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-amber-400 border-2 border-black group-hover:rotate-[10deg] transition-transform">
                        <FiChevronRight className="h-5 w-5 text-black" />
                      </div>
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 p-4 bg-gray-100 dark:bg-gray-800 border-4 border-black border-dashed opacity-50 justify-end">
                      <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                        Ini artikel terakhir
                      </p>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-gray-300 dark:bg-gray-700 border-2 border-black">
                        <FiChevronRight className="h-5 w-5 text-gray-500" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Back to Home */}
                <div className="mt-6 flex justify-center">
                  <Link
                    href="/"
                    onClick={closeModal}
                    className="group inline-flex items-center gap-2 px-5 py-3 bg-black text-white border-2 border-black font-bold text-sm shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
                  >
                    <FiHome className="h-4 w-4" />
                    <span>Kembali ke halaman depan</span>
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}