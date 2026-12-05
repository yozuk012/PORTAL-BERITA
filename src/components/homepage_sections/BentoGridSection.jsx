// src/components/homepage_sections/BentoGridSection.jsx

"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FiUser,
  FiClock,
  FiCalendar,
  FiArrowRight,
  FiEye,
  FiAlertCircle,
} from "react-icons/fi";
import {
  cn,
  getCategoryColor,
  formatDate,
  getRelativeTime,
  truncateText,
} from "@/lib/styleHelpers";
import { getCategoryFallback } from "@/lib/svgFallback";

/**
 * BentoGridSection - Komponen UI Etalase Berita Utama KRONIK
 * Bento Grid layout dengan featured article dan regular articles
 *
 * @param {Object} props
 * @param {Array} props.articles - Daftar artikel untuk ditampilkan
 * @param {string} props.activeCategory - Kategori aktif saat ini
 * @param {string} props.searchQuery - Query pencarian aktif
 * @param {Function} props.onArticleClick - Callback saat artikel diklik (buka quick read)
 * @param {Function} props.onShowAll - Callback saat tombol "Tampilkan semua" diklik
 * @param {Function} props.isArticleRead - Function untuk cek status baca artikel
 */
export default function BentoGridSection({
  articles = [],
  activeCategory = "Semua",
  searchQuery = "",
  onArticleClick,
  onShowAll,
  isArticleRead = () => false,
}) {
  const handleArticleClick = (article) => {
    if (onArticleClick && typeof onArticleClick === "function") {
      onArticleClick(article.id);
    }
  };

  const handleShowAll = () => {
    if (onShowAll && typeof onShowAll === "function") {
      onShowAll();
    }
  };

  // Separate featured and regular articles
  const featuredArticle = articles.find((article) => article.featured);
  const regularArticles = articles.filter(
    (article) => !article.featured || article.id !== featuredArticle?.id
  );

  // Empty state
  if (articles.length === 0) {
    return (
      <section
        aria-label="Etalase berita utama"
        className="relative bg-white dark:bg-gray-900 py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white">
              Etalase berita utama edisi hari ini
            </h2>
          </div>

          {/* Empty State */}
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-amber-50 dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex h-16 w-16 items-center justify-center bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mb-4">
              <FiAlertCircle className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-xl font-black text-black dark:text-white mb-2 text-center">
              Belum ada berita yang cocok dengan kata kunci tersebut
            </h3>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center max-w-md mb-6">
              Coba gunakan istilah yang lebih umum seperti "energi", "anggaran",
              atau "film", atau kembalikan ke seluruh liputan hari ini.
            </p>
            <button
              type="button"
              onClick={handleShowAll}
              className="group flex items-center gap-2 px-6 py-3 bg-black text-white border-2 border-black font-bold shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
              aria-label="Tampilkan semua berita"
            >
              <span>Tampilkan semua berita</span>
              <FiArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Etalase berita utama"
      className="relative bg-white dark:bg-gray-900 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white">
              Etalase berita utama edisi hari ini
            </h2>
            {searchQuery && (
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">
                Hasil pencarian: "{searchQuery}"
              </p>
            )}
          </div>

          {/* Show All Button */}
          {(activeCategory !== "Semua" || searchQuery) && (
            <button
              type="button"
              onClick={handleShowAll}
              className="group flex items-center gap-2 px-4 py-2 bg-black text-white border-2 border-black font-bold text-sm shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
              aria-label="Tampilkan semua berita"
            >
              <span>Tampilkan semua berita</span>
              <FiArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Article - Large Card */}
          {featuredArticle && (
            <article className="lg:col-span-2 lg:row-span-2 group">
              <button
                type="button"
                onClick={() => handleArticleClick(featuredArticle)}
                className="relative w-full h-full min-h-[500px] bg-white dark:bg-gray-800 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 overflow-hidden text-left focus:outline-none focus:ring-4 focus:ring-amber-400"
                aria-label={`Baca berita: ${featuredArticle.title}`}
              >
                {/* Image */}
                <div className="relative h-64 lg:h-80 overflow-hidden border-b-4 border-black">
                  <Image
                    src={featuredArticle.image || getCategoryFallback(featuredArticle.category, featuredArticle.title)}
                    alt={featuredArticle.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />

                  {/* Read Status Badge */}
                  {isArticleRead(featuredArticle.id) && (
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-black/90 text-white border-2 border-white text-xs font-bold">
                      <FiEye className="h-3 w-3" />
                      <span>Sudah dibaca</span>
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={cn(
                        "inline-flex items-center px-3 py-1.5 text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                        getCategoryColor(featuredArticle.category)
                      )}
                    >
                      {featuredArticle.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-black dark:text-white mb-3 leading-tight group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {featuredArticle.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    {featuredArticle.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 flex-wrap text-xs font-bold text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <FiUser className="h-3.5 w-3.5" />
                      {featuredArticle.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5" />
                      {formatDate(featuredArticle.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock className="h-3.5 w-3.5" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  {/* Read More CTA */}
                  <div className="mt-4 flex items-center gap-2 text-sm font-black text-black dark:text-white">
                    <span>Baca selengkapnya</span>
                    <FiArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            </article>
          )}

          {/* Regular Articles - Small Cards */}
          {regularArticles.slice(0, 4).map((article, index) => (
            <article key={article.id} className="group">
              <button
                type="button"
                onClick={() => handleArticleClick(article)}
                className="relative w-full h-full bg-white dark:bg-gray-800 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 overflow-hidden text-left focus:outline-none focus:ring-4 focus:ring-amber-400"
                aria-label={`Baca berita: ${article.title}`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden border-b-4 border-black">
                  <Image
                    src={article.image || getCategoryFallback(article.category, article.title)}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Read Status Badge */}
                  {isArticleRead(article.id) && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/90 text-white border-2 border-white text-[10px] font-bold">
                      <FiEye className="h-2.5 w-2.5" />
                      <span>Dibaca</span>
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={cn(
                        "inline-flex items-center px-2 py-1 text-[10px] font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                        getCategoryColor(article.category)
                      )}
                    >
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-base sm:text-lg font-black text-black dark:text-white mb-2 leading-tight line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">
                    {truncateText(article.excerpt, 100)}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-3 flex-wrap text-[10px] sm:text-xs font-bold text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <FiUser className="h-3 w-3" />
                      {article.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock className="h-3 w-3" />
                      {getRelativeTime(article.date)}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* Additional Articles - List View */}
        {regularArticles.length > 4 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {regularArticles.slice(4, 8).map((article) => (
              <article key={article.id} className="group">
                <button
                  type="button"
                  onClick={() => handleArticleClick(article)}
                  className="relative w-full flex gap-4 p-4 bg-white dark:bg-gray-800 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 text-left focus:outline-none focus:ring-4 focus:ring-amber-400"
                  aria-label={`Baca berita: ${article.title}`}
                >
                  {/* Image */}
                  <div className="relative w-32 h-32 shrink-0 overflow-hidden border-2 border-black">
                    <Image
                      src={article.image || getCategoryFallback(article.category, article.title)}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="128px"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span
                        className={cn(
                          "inline-block px-2 py-0.5 text-[10px] font-black border border-black mb-2",
                          getCategoryColor(article.category)
                        )}
                      >
                        {article.category}
                      </span>
                      <h3 className="text-sm sm:text-base font-black text-black dark:text-white leading-tight line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {article.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] sm:text-xs font-bold text-gray-600 dark:text-gray-400 mt-2">
                      <span className="flex items-center gap-1">
                        <FiUser className="h-3 w-3" />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiClock className="h-3 w-3" />
                        {getRelativeTime(article.date)}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}