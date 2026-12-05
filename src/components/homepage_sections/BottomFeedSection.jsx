// src/components/homepage_sections/BottomFeedSection.jsx

"use client";

import Image from "next/image";
import {
  FiUser,
  FiClock,
  FiArrowRight,
  FiEye,
  FiList,
  FiCheckCircle,
} from "react-icons/fi";
import {
  cn,
  getCategoryColor,
  getRelativeTime,
  truncateText,
} from "@/lib/styleHelpers";
import { getCategoryFallback } from "@/lib/svgFallback";

/**
 * BottomFeedSection - Komponen UI Feed Berita Tambahan KRONIK
 * List view berita dengan format ringkas & terverifikasi
 *
 * @param {Object} props
 * @param {Array} props.articles - Daftar artikel untuk ditampilkan
 * @param {Function} props.onArticleClick - Callback saat artikel diklik
 * @param {Function} props.isArticleRead - Function untuk cek status baca artikel
 */
export default function BottomFeedSection({
  articles = [],
  onArticleClick,
  isArticleRead = () => false,
}) {
  const handleArticleClick = (article) => {
    if (onArticleClick && typeof onArticleClick === "function") {
      onArticleClick(article.id);
    }
  };

  // Empty state
  if (articles.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Kilas berita terkini"
      className="relative bg-amber-50 dark:bg-gray-800 border-t-4 border-black py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)]">
              <FiList className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-black dark:text-white leading-tight">
                Kilas berita terkini
              </h2>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1 flex items-center gap-2">
                <FiCheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Ringkas & terverifikasi
              </p>
            </div>
          </div>

          {/* Article Count */}
          <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-900 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-sm font-bold text-black dark:text-white">
              {articles.length} laporan
            </span>
          </div>
        </div>

        {/* Feed List */}
        <div className="space-y-4">
          {articles.map((article, index) => {
            const isRead = isArticleRead(article.id);

            return (
              <article
                key={article.id}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <button
                  type="button"
                  onClick={() => handleArticleClick(article)}
                  className={cn(
                    "relative w-full flex flex-col sm:flex-row gap-4 p-4 sm:p-5 bg-white dark:bg-gray-900 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]",
                    "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)]",
                    "transition-all duration-200 text-left",
                    "focus:outline-none focus:ring-4 focus:ring-amber-400",
                    isRead && "opacity-75"
                  )}
                  aria-label={`Baca berita: ${article.title}${isRead ? " (sudah dibaca)" : ""}`}
                >
                  {/* Image */}
                  <div className="relative w-full sm:w-48 h-48 sm:h-32 shrink-0 overflow-hidden border-2 border-black">
                    <Image
                      src={
                        article.image ||
                        getCategoryFallback(article.category, article.title)
                      }
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 192px"
                    />

                    {/* Read Status Badge */}
                    {isRead && (
                      <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-black/90 text-white border-2 border-white text-[10px] font-bold">
                        <FiEye className="h-2.5 w-2.5" />
                        <span>Dibaca</span>
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-2 left-2">
                      <span
                        className={cn(
                          "inline-block px-2 py-0.5 text-[10px] font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                          getCategoryColor(article.category)
                        )}
                      >
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-black text-black dark:text-white leading-tight mb-2 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">
                        {truncateText(article.excerpt, 150)}
                      </p>
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-bold text-gray-600 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <FiUser className="h-3 w-3" />
                          {article.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiClock className="h-3 w-3" />
                          {getRelativeTime(article.date)}
                        </span>
                        {article.readTime && (
                          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-800 border border-black">
                            {article.readTime}
                          </span>
                        )}
                      </div>

                      {/* Read More CTA */}
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-black dark:text-white">
                        <span className="hidden sm:inline">Baca</span>
                        <FiArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Hover Arrow Indicator */}
                  <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-4 h-10 w-10 items-center justify-center bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <FiArrowRight className="h-5 w-5 text-black" />
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Bottom Decorative Element */}
        <div className="mt-8 flex items-center justify-center gap-2">
          <div className="h-1 w-8 bg-black"></div>
          <div className="h-1 w-4 bg-amber-400 border border-black"></div>
          <div className="h-1 w-8 bg-black"></div>
        </div>
      </div>
    </section>
  );
}