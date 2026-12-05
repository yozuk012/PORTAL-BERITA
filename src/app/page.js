// src/app/page.js

"use client";

import {
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";
import { FiArrowRight, FiSearch, FiX } from "react-icons/fi";

// Components
import NavbarSection from "@/components/homepage_sections/NavbarSection";
import BreakingTickerSection from "@/components/homepage_sections/BreakingTickerSection";
import ActiveFilterBarSection from "@/components/homepage_sections/ActiveFilterBarSection";
import BentoGridSection from "@/components/homepage_sections/BentoGridSection";
import BottomFeedSection from "@/components/homepage_sections/BottomFeedSection";
import FooterSection from "@/components/homepage_sections/FooterSection";
import QuickReadModalSection from "@/components/homepage_sections/QuickReadModalSection";
import ToastNotificationSection from "@/components/homepage_sections/ToastNotificationSection";

// Hooks
import { useNewsFilter } from "@/hooks/useNewsFilter";
import { useToast } from "@/hooks/useToast";

// Lib
import { articlesData, categories } from "@/lib/articlesData";
import { readHistoryStorage } from "@/lib/storageUtils";

// Keeps the server and hydration snapshots consistent before browser-only state is read.
const subscribeToHydration = () => () => {};

export default function HomePage() {
  const router = useRouter();
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false
  );

  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [quickReadArticleId, setQuickReadArticleId] = useState(null);
  const [isQuickReadOpen, setIsQuickReadOpen] = useState(false);
  const [currentDate] = useState("Sabtu, 5 Desember 2026");

  // Refs
  const searchInputRef = useRef(null);
  const newsletterRef = useRef(null);
  const mainContentRef = useRef(null);

  // ============================================
  // HOOKS
  // ============================================
  const {
    activeCategory,
    filteredArticles,
    categoryStats,
    setCategory,
    clearAllFilters,
    hasActiveFilters,
    getEmptyStateMessage,
  } = useNewsFilter({
    initialCategory: "Semua",
    enablePersistence: true,
    debounceDelay: 300,
  });

  const {
    showToast,
    showSuccess,
    showError,
    showInfo,
  } = useToast({
    position: "bottom-right",
    maxToasts: 3,
    defaultDuration: 3000,
  });

  // ============================================
  // DEBOUNCE SEARCH
  // ============================================
  useEffect(() => {
    if (searchQuery === "") {
      setDebouncedQuery("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // ============================================
  // COMPUTED VALUES
  // ============================================
  const displayedArticles = useMemo(() => {
    let result = filteredArticles;

    // Apply search filter on top of category filter
    if (debouncedQuery.trim() !== "") {
      const query = debouncedQuery.toLowerCase();
      result = result.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.author.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query)
      );
    }

    return result;
  }, [filteredArticles, debouncedQuery]);

  // Split articles for different sections
  const bentoArticles = useMemo(() => {
    return displayedArticles.slice(0, 8);
  }, [displayedArticles]);

  const bottomFeedArticles = useMemo(() => {
    return displayedArticles.slice(8, 16);
  }, [displayedArticles]);

  const tickerArticles = useMemo(() => {
    return displayedArticles.slice(0, 6);
  }, [displayedArticles]);

  // Check if article is read
  const isArticleRead = useCallback((articleId) => {
    if (!isHydrated) return false;

    try {
      return readHistoryStorage.isRead(articleId);
    } catch {
      return false;
    }
  }, [isHydrated]);

  // ============================================
  // HANDLERS
  // ============================================

  /**
   * Toggle search modal
   */
  const handleSearchToggle = useCallback(() => {
    setIsSearchOpen((prev) => {
      const newState = !prev;
      if (newState) {
        // Focus input after modal opens
        setTimeout(() => {
          searchInputRef.current?.focus();
        }, 100);
      } else {
        setSearchQuery("");
      }
      return newState;
    });
  }, []);

  /**
   * Close search modal
   */
  const handleSearchClose = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
  }, []);

  /**
   * Handle search input change
   */
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  /**
   * Handle search submit
   */
  const handleSearchSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (searchQuery.trim() === "") {
        showInfo("Masukkan kata kunci pencarian");
        return;
      }
      showSuccess(`Menampilkan hasil untuk "${searchQuery}"`);
      setIsSearchOpen(false);
    },
    [searchQuery, showInfo, showSuccess]
  );

  /**
   * Handle category change
   */
  const handleCategoryChange = useCallback(
    (category) => {
      setCategory(category);
      if (category !== "Semua") {
        showInfo(`Filter: ${category}`);
      }
    },
    [setCategory, showInfo]
  );

  /**
   * Handle article click (open quick read)
   */
  const handleArticleClick = useCallback((articleId) => {
    setQuickReadArticleId(articleId);
    setIsQuickReadOpen(true);
  }, []);

  /**
   * Close quick read modal
   */
  const handleQuickReadClose = useCallback(() => {
    setIsQuickReadOpen(false);
    setTimeout(() => {
      setQuickReadArticleId(null);
    }, 300);
  }, []);

  /**
   * Scroll to newsletter section
   */
  const handleNewsletterClick = useCallback(() => {
    const newsletterElement = document.getElementById("langganan-buletin");
    if (newsletterElement) {
      newsletterElement.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      showInfo("Scroll ke bagian langganan buletin");
    }
  }, [showInfo]);

  /**
   * Handle show all articles
   */
  const handleShowAll = useCallback(() => {
    clearAllFilters();
    showSuccess("Menampilkan semua berita");
  }, [clearAllFilters, showSuccess]);

  /**
   * Handle keyboard shortcuts
   */
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + K for search
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        handleSearchToggle();
      }

      // Escape to close modals
      if (e.key === "Escape") {
        if (isSearchOpen) {
          handleSearchClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen, handleSearchToggle, handleSearchClose]);

  // ============================================
  // WELCOME TOAST (first visit)
  // ============================================
  useEffect(() => {
    const hasVisited = sessionStorage.getItem("kronik_welcomed");
    if (!hasVisited) {
      const timer = setTimeout(() => {
        showSuccess("Selamat datang di KRONIK ✨");
        sessionStorage.setItem("kronik_welcomed", "true");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  // ============================================
  // RENDER
  // ============================================
  return (
    <>
      {/* Skip to main content - Accessibility */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:border-2 focus:border-white focus:font-bold"
      >
        Lewati ke konten utama
      </a>

      {/* Navbar */}
      <NavbarSection
        currentDate={currentDate}
        onSearchToggle={handleSearchToggle}
        onNewsletterClick={handleNewsletterClick}
      />

      {/* Main Content */}
      <main
        id="konten-utama"
        ref={mainContentRef}
        className="pt-20"
        role="main"
        aria-label="Konten utama"
      >
        {/* Breaking Ticker */}
        <BreakingTickerSection
          articles={tickerArticles}
          activeCategory={activeCategory}
          onShowAll={handleShowAll}
        />

        {/* Active Filter Bar */}
        <ActiveFilterBarSection
          activeCategory={activeCategory}
          categories={categories}
          categoryStats={categoryStats}
          totalArticles={displayedArticles.length}
          onCategoryChange={handleCategoryChange}
          onNewsletterClick={handleNewsletterClick}
        />

        {/* Bento Grid - Featured Articles */}
        <BentoGridSection
          articles={bentoArticles}
          activeCategory={activeCategory}
          searchQuery={debouncedQuery}
          onArticleClick={handleArticleClick}
          onShowAll={handleShowAll}
          isArticleRead={isArticleRead}
        />

        {/* Bottom Feed - Additional Articles */}
        {bottomFeedArticles.length > 0 && (
          <BottomFeedSection
            articles={bottomFeedArticles}
            onArticleClick={handleArticleClick}
            isArticleRead={isArticleRead}
          />
        )}
      </main>

      {/* Footer with Newsletter */}
      <div ref={newsletterRef}>
        <FooterSection currentYear="2026" />
      </div>

      {/* Search Modal Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleSearchClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian berita"
        >
          <div className="w-full max-w-2xl bg-white dark:bg-gray-900 border-4 border-black shadow-[8px_8px_0px_0px_rgba(251,191,36,1)] animate-scale-in">
            {/* Search Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-amber-400 border-b-4 border-black">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center bg-black text-white border-2 border-black">
                  <FiSearch className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-black text-black">
                  Cari berita
                </h2>
              </div>
              <button
                type="button"
                onClick={handleSearchClose}
                className="flex h-8 w-8 items-center justify-center bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all focus:outline-none focus:ring-2 focus:ring-black"
                aria-label="Tutup pencarian"
              >
                <FiX className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Search Form */}
            <form onSubmit={handleSearchSubmit} className="p-5">
              <label
                htmlFor="global-search"
                className="block text-sm font-bold text-black dark:text-white mb-2"
              >
                Cari berdasarkan judul, topik, atau penulis
              </label>
              <div className="relative">
                <input
                  id="global-search"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Contoh: energi, anggaran, film..."
                  className="w-full px-4 py-3 pr-12 bg-white dark:bg-gray-800 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-medium text-black dark:text-white placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-amber-400"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-black text-white border-2 border-black hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
                  aria-label="Cari"
                >
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Search Tips */}
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
                  Tips:
                </span>
                {["RUU", "BI Rate", "5G", "FFI"].map((tip) => (
                  <button
                    key={tip}
                    type="button"
                    onClick={() => setSearchQuery(tip)}
                    className="px-2 py-1 text-xs font-bold bg-amber-50 dark:bg-gray-800 border-2 border-black hover:bg-amber-400 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    {tip}
                  </button>
                ))}
              </div>

              {/* Keyboard Shortcut Hint */}
              <p className="mt-4 text-xs font-medium text-gray-600 dark:text-gray-400">
                Tekan{" "}
                <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 border border-black font-mono text-[10px]">
                  Esc
                </kbd>{" "}
                untuk menutup
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Quick Read Modal */}
      {isQuickReadOpen && (
        <QuickReadModalSection
          articles={displayedArticles}
          initialArticleId={quickReadArticleId}
          onClose={handleQuickReadClose}
        />
      )}

      {/* Toast Notifications */}
      <ToastNotificationSection position="bottom-right" maxToasts={3} />
    </>
  );
}