// src/components/homepage_sections/BreakingTickerSection.jsx

"use client";

import Link from "next/link";
import {
  FiRadio,
  FiTag,
  FiArrowRight,
  FiClock,
} from "react-icons/fi";
import { cn, getCategoryColor, formatDate, getRelativeTime } from "@/lib/styleHelpers";

/**
 * BreakingTickerSection - Komponen UI Ticker Berita Terkini KRONIK
 * Marquee ticker dengan label kategori dan CTA
 *
 * @param {Object} props
 * @param {Array} props.articles - Daftar artikel untuk ditampilkan di ticker
 * @param {string} props.activeCategory - Kategori aktif saat ini
 * @param {Function} props.onShowAll - Callback saat tombol "Tampilkan semua" diklik
 */
export default function BreakingTickerSection({
  articles = [],
  activeCategory = "Semua",
  onShowAll,
}) {
  // Duplicate articles for seamless infinite scroll
  const tickerItems = articles.length > 0 ? [...articles, ...articles] : [];

  const handleShowAll = () => {
    if (onShowAll && typeof onShowAll === "function") {
      onShowAll();
    }
  };

  return (
    <section
      aria-label="Kilas berita terkini"
      className="relative bg-white dark:bg-gray-900 border-b-4 border-black"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Ticker */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-b-2 border-black">
          {/* Left: Label + Category Badge */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Breaking News Label */}
            <div className="flex items-center gap-2">
              <div className="relative flex h-10 w-10 items-center justify-center bg-red-500 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <FiRadio className="h-5 w-5 text-white animate-pulse" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500 border border-black"></span>
                </span>
              </div>
              <div>
                <h2 className="text-lg font-black text-black dark:text-white leading-none">
                  Kilas terkini
                </h2>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mt-0.5">
                  Update real-time
                </p>
              </div>
            </div>

            {/* Category Badge */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <FiTag className="h-3.5 w-3.5 text-black dark:text-white" />
                <span className="text-xs font-bold text-black dark:text-white">
                  Kategori:
                </span>
                <span
                  className={cn(
                    "px-2 py-0.5 text-xs font-black border border-black",
                    getCategoryColor(activeCategory)
                  )}
                >
                  {activeCategory}
                </span>
              </div>

              {/* Article Count */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-xs font-black text-black">
                  {articles.length} laporan
                </span>
              </div>
            </div>
          </div>

          {/* Right: Show All Button */}
          <button
            type="button"
            onClick={handleShowAll}
            className="group flex items-center gap-2 px-4 py-2 bg-black text-white border-2 border-black font-bold text-sm shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
            aria-label="Tampilkan semua berita"
          >
            <span>Tampilkan semua berita</span>
            <FiArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Ticker Marquee */}
        <div
          className="relative py-4 overflow-hidden group"
          role="marquee"
          aria-label="Berita terkini berjalan"
        >
          {/* Fade Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>

          {/* Marquee Track */}
          <div className="ticker-marquee flex gap-4 whitespace-nowrap hover:[animation-play-state:paused]">
            {tickerItems.length > 0 ? (
              tickerItems.map((article, index) => (
                <Link
                  key={`${article.id}-${index}`}
                  href={article.url || "#"}
                  className="group/item inline-flex items-center gap-3 px-4 py-2.5 bg-white dark:bg-gray-800 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400"
                  aria-label={`Berita: ${article.title}`}
                >
                  {/* Category Badge */}
                  <span
                    className={cn(
                      "px-2 py-0.5 text-[10px] font-black border border-black uppercase tracking-wide",
                      getCategoryColor(article.category)
                    )}
                  >
                    {article.category}
                  </span>

                  {/* Title */}
                  <span className="text-sm font-bold text-black dark:text-white max-w-md truncate">
                    {article.title}
                  </span>

                  {/* Time */}
                  <span className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                    <FiClock className="h-3 w-3" />
                    <span>{getRelativeTime(article.date)}</span>
                  </span>

                  {/* Arrow */}
                  <FiArrowRight className="h-4 w-4 text-black dark:text-white group-hover/item:translate-x-1 transition-transform" />
                </Link>
              ))
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 dark:bg-gray-800 border-2 border-black">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Belum ada berita terkini
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inline CSS for Marquee Animation */}
      <style jsx>{`
        @keyframes ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .ticker-marquee {
          animation: ticker-scroll 40s linear infinite;
          width: max-content;
        }

        .ticker-marquee:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .ticker-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}