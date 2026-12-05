// src/components/homepage_sections/ActiveFilterBarSection.jsx

"use client";

import {
  FiGrid,
  FiFilter,
  FiMail,
  FiBarChart2,
  FiCheck,
} from "react-icons/fi";
import { cn, getCategoryColor } from "@/lib/styleHelpers";

/**
 * ActiveFilterBarSection - Komponen UI Filter Bar Kategori KRONIK
 * Menampilkan kategori aktif dengan visual emphasis Neo-Brutalism
 *
 * @param {Object} props
 * @param {string} props.activeCategory - Kategori yang sedang aktif
 * @param {Array} props.categories - Daftar kategori tersedia
 * @param {Object} props.categoryStats - Statistik jumlah artikel per kategori
 * @param {number} props.totalArticles - Total artikel yang ditampilkan
 * @param {Function} props.onCategoryChange - Callback saat kategori dipilih
 * @param {Function} props.onNewsletterClick - Callback saat tombol newsletter diklik
 */
export default function ActiveFilterBarSection({
  activeCategory = "Semua",
  categories = ["Semua", "Politik", "Ekonomi", "Teknologi", "Budaya"],
  categoryStats = {},
  totalArticles = 0,
  onCategoryChange,
  onNewsletterClick,
}) {
  const handleCategoryClick = (category) => {
    if (onCategoryChange && typeof onCategoryChange === "function") {
      onCategoryChange(category);
    }
  };

  const handleNewsletterClick = () => {
    if (onNewsletterClick && typeof onNewsletterClick === "function") {
      onNewsletterClick();
    }
  };

  return (
    <section
      aria-label="Filter kategori berita"
      className="relative bg-amber-50 dark:bg-gray-800 border-b-4 border-black"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
          {/* Left: Title & Description */}
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)]">
              <FiFilter className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white leading-tight">
                Pilih kategori berita
              </h2>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">
                Saring liputan sesuai minat Anda
              </p>
            </div>
          </div>

          {/* Right: Stats + Newsletter CTA */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Stats Badge */}
            <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-900 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <FiBarChart2 className="h-4 w-4 text-black dark:text-white" />
              <span className="text-sm font-bold text-black dark:text-white">
                Menampilkan{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  {totalArticles}
                </span>{" "}
                laporan
              </span>
            </div>

            {/* Newsletter CTA */}
            <button
              type="button"
              onClick={handleNewsletterClick}
              className="group flex items-center gap-2 px-4 py-2 bg-amber-400 text-black border-2 border-black font-bold text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
              aria-label="Langganan buletin pagi KRONIK"
            >
              <FiMail className="h-4 w-4" />
              <span className="hidden sm:inline">Langganan buletin pagi</span>
              <span className="sm:hidden">Buletin</span>
            </button>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryStats[category] ?? 0;
            const isAllCategory = category === "Semua";

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className={cn(
                  "group relative flex items-center justify-between gap-2 px-4 py-3 border-2 border-black font-bold text-sm transition-all duration-200",
                  "hover:translate-x-[-2px] hover:translate-y-[-2px]",
                  "focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2",
                  isActive
                    ? "bg-black text-white shadow-[5px_5px_0px_0px_rgba(251,191,36,1)] hover:shadow-[7px_7px_0px_0px_rgba(251,191,36,1)]"
                    : "bg-white dark:bg-gray-900 text-black dark:text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]"
                )}
                aria-pressed={isActive}
                aria-label={`Filter kategori ${category}${count > 0 ? `, ${count} artikel` : ""}`}
              >
                {/* Left: Category Name with Icon */}
                <span className="flex items-center gap-2">
                  {/* Category Color Indicator */}
                  {!isAllCategory && (
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center border border-black text-[10px] font-black",
                        getCategoryColor(category)
                      )}
                      aria-hidden="true"
                    >
                      {category[0]}
                    </span>
                  )}

                  {isAllCategory && (
                    <span className="flex h-6 w-6 items-center justify-center bg-black text-white border border-white">
                      <FiGrid className="h-3.5 w-3.5" />
                    </span>
                  )}

                  <span className="text-sm sm:text-base">{category}</span>
                </span>

                {/* Right: Count Badge */}
                <span
                  className={cn(
                    "flex items-center gap-1 px-2 py-0.5 text-xs font-black border",
                    isActive
                      ? "bg-amber-400 text-black border-amber-400"
                      : "bg-gray-100 dark:bg-gray-800 text-black dark:text-white border-black"
                  )}
                >
                  {isActive && <FiCheck className="h-3 w-3" />}
                  {count}
                </span>

                {/* Active Indicator Dot */}
                {isActive && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-amber-400 border border-black"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Filter Summary */}
        {activeCategory !== "Semua" && (
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Filter aktif:
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                getCategoryColor(activeCategory)
              )}
            >
              <FiCheck className="h-3 w-3" />
              {activeCategory}
            </span>
            <button
              type="button"
              onClick={() => handleCategoryClick("Semua")}
              className="inline-flex items-center gap-1 px-3 py-1 text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Reset filter ke semua kategori"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}