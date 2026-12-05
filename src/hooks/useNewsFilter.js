// src/hooks/useNewsFilter.js

import { useState, useEffect, useCallback, useMemo } from "react";
import { articlesData, categories, getArticlesByCategory, searchArticles } from "@/lib/articlesData";
import { filterStorage } from "@/lib/storageUtils";

/**
 * Custom hook untuk mengelola filter berita KRONIK
 * Menangani filtering kategori, search query, dan kombinasi keduanya
 */
export const useNewsFilter = (options = {}) => {
  const {
    initialCategory = "Semua",
    enablePersistence = true,
    debounceDelay = 300,
  } = options;

  // State management
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);

  /**
   * Initialize category from localStorage
   */
  useEffect(() => {
    if (typeof window === "undefined" || !enablePersistence) return;

    try {
      const savedCategory = filterStorage.get();
      if (savedCategory && categories.includes(savedCategory)) {
        setActiveCategory(savedCategory);
      }
    } catch (error) {
      console.warn("Failed to load saved category:", error);
    }
  }, [enablePersistence]);

  /**
   * Persist category to localStorage
   */
  useEffect(() => {
    if (typeof window === "undefined" || !enablePersistence) return;

    try {
      filterStorage.set(activeCategory);
    } catch (error) {
      console.warn("Failed to save category:", error);
    }
  }, [activeCategory, enablePersistence]);

  /**
   * Debounce search query
   */
  useEffect(() => {
    if (searchQuery === "") {
      setDebouncedQuery("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, debounceDelay);

    return () => clearTimeout(timer);
  }, [searchQuery, debounceDelay]);

  /**
   * Set active category
   */
  const setCategory = useCallback((category) => {
    if (!categories.includes(category)) {
      console.warn(`Invalid category: ${category}`);
      return;
    }

    setIsFiltering(true);
    setActiveCategory(category);

    // Simulate filtering delay for UX
    setTimeout(() => {
      setIsFiltering(false);
    }, 200);
  }, []);

  /**
   * Set search query
   */
  const setSearchQueryHandler = useCallback((query) => {
    if (typeof query !== "string") {
      console.warn("Search query must be a string");
      return;
    }

    setSearchQuery(query);
  }, []);

  /**
   * Clear search query
   */
  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setDebouncedQuery("");
  }, []);

  /**
   * Clear all filters (category + search)
   */
  const clearAllFilters = useCallback(() => {
    setActiveCategory(initialCategory);
    setSearchQuery("");
    setDebouncedQuery("");
  }, [initialCategory]);

  /**
   * Reset to initial state
   */
  const resetFilters = useCallback(() => {
    clearAllFilters();
  }, [clearAllFilters]);

  /**
   * Get filtered articles based on category and search
   */
  const filteredArticles = useMemo(() => {
    let result = articlesData;

    // Apply category filter
    if (activeCategory !== "Semua") {
      result = getArticlesByCategory(activeCategory);
    }

    // Apply search filter
    if (debouncedQuery.trim() !== "") {
      const searchResults = searchArticles(debouncedQuery);
      // Intersection: articles must match both category AND search
      result = result.filter((article) =>
        searchResults.some((searchArticle) => searchArticle.id === article.id)
      );
    }

    return result;
  }, [activeCategory, debouncedQuery]);

  /**
   * Get article count by category
   */
  const getArticleCount = useCallback(
    (category) => {
      if (category === "Semua") {
        return articlesData.length;
      }
      return articlesData.filter((article) => article.category === category).length;
    },
    []
  );

  /**
   * Check if any filters are active
   */
  const hasActiveFilters = useMemo(() => {
    return activeCategory !== "Semua" || debouncedQuery.trim() !== "";
  }, [activeCategory, debouncedQuery]);

  /**
   * Get active filter summary
   */
  const getFilterSummary = useCallback(() => {
    const parts = [];

    if (activeCategory !== "Semua") {
      parts.push(`Kategori: ${activeCategory}`);
    }

    if (debouncedQuery.trim() !== "") {
      parts.push(`Pencarian: "${debouncedQuery}"`);
    }

    if (parts.length === 0) {
      return "Menampilkan semua berita";
    }

    return parts.join(" • ");
  }, [activeCategory, debouncedQuery]);

  /**
   * Get empty state message
   */
  const getEmptyStateMessage = useCallback(() => {
    if (debouncedQuery.trim() !== "" && filteredArticles.length === 0) {
      return {
        title: "Tidak ada berita yang cocok",
        description: `Coba gunakan istilah yang lebih umum atau kembalikan ke seluruh liputan hari ini.`,
        suggestion: "Coba kata kunci lain atau hapus filter",
      };
    }

    if (activeCategory !== "Semua" && filteredArticles.length === 0) {
      return {
        title: "Belum ada berita di kategori ini",
        description: `Kategori ${activeCategory} belum memiliki berita untuk hari ini.`,
        suggestion: "Pilih kategori lain atau tampilkan semua berita",
      };
    }

    return {
      title: "Tidak ada berita",
      description: "Tidak ada berita yang tersedia saat ini.",
      suggestion: "Coba lagi nanti",
    };
  }, [activeCategory, debouncedQuery, filteredArticles.length]);

  /**
   * Get category stats for UI
   */
  const categoryStats = useMemo(() => {
    return categories.map((category) => ({
      name: category,
      count: getArticleCount(category),
      isActive: activeCategory === category,
    }));
  }, [activeCategory, getArticleCount]);

  return {
    // State
    activeCategory,
    searchQuery,
    debouncedQuery,
    isFiltering,
    filteredArticles,

    // Computed
    hasActiveFilters,
    categoryStats,

    // Actions
    setCategory,
    setSearchQuery: setSearchQueryHandler,
    clearSearch,
    clearAllFilters,
    resetFilters,

    // Helpers
    getArticleCount,
    getFilterSummary,
    getEmptyStateMessage,
  };
};