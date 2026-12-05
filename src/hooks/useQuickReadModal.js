// src/hooks/useQuickReadModal.js

import { useState, useEffect, useCallback, useMemo } from "react";
import { copyArticleLink, generateShareLinks } from "@/lib/clipboardUtils";
import { readHistoryStorage } from "@/lib/storageUtils";
import { validateArticleId } from "@/lib/validators";

/**
 * Custom hook untuk mengelola Quick Read Modal KRONIK
 * Menangani modal state, navigation, share, dan read history
 */
export const useQuickReadModal = (options = {}) => {
  const {
    articles = [],
    enableKeyboardNavigation = true,
    enableReadHistory = true,
    onArticleChange,
    onClose,
  } = options;

  // State management
  const [isOpen, setIsOpen] = useState(false);
  const [currentArticleId, setCurrentArticleId] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isShareMenuOpen, setIsShareMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Get current article object
   */
  const currentArticle = useMemo(() => {
    if (!currentArticleId) return null;
    
    const validation = validateArticleId(currentArticleId);
    if (!validation.isValid) return null;

    return articles.find((article) => article.id === currentArticleId) || null;
  }, [currentArticleId, articles]);

  /**
   * Get current article index
   */
  const currentIndex = useMemo(() => {
    if (!currentArticle) return -1;
    return articles.findIndex((article) => article.id === currentArticleId);
  }, [currentArticle, currentArticleId, articles]);

  /**
   * Check if there's a previous article
   */
  const hasPrevious = useMemo(() => {
    return currentIndex > 0;
  }, [currentIndex]);

  /**
   * Check if there's a next article
   */
  const hasNext = useMemo(() => {
    return currentIndex >= 0 && currentIndex < articles.length - 1;
  }, [currentIndex, articles.length]);

  /**
   * Get previous article
   */
  const previousArticle = useMemo(() => {
    if (!hasPrevious) return null;
    return articles[currentIndex - 1];
  }, [hasPrevious, currentIndex, articles]);

  /**
   * Get next article
   */
  const nextArticle = useMemo(() => {
    if (!hasNext) return null;
    return articles[currentIndex + 1];
  }, [hasNext, currentIndex, articles]);

  /**
   * Open modal with specific article
   */
  const openModal = useCallback(
    (articleId) => {
      const validation = validateArticleId(articleId);
      if (!validation.isValid) {
        console.warn("Invalid article ID:", articleId);
        return;
      }

      const article = articles.find((a) => a.id === articleId);
      if (!article) {
        console.warn("Article not found:", articleId);
        return;
      }

      setIsLoading(true);
      setCurrentArticleId(articleId);
      setIsOpen(true);
      setIsShareMenuOpen(false);
      setIsCopied(false);

      // Mark as read
      if (enableReadHistory) {
        try {
          readHistoryStorage.add(articleId);
        } catch (error) {
          console.warn("Failed to mark article as read:", error);
        }
      }

      // Simulate loading delay for smooth transition
      setTimeout(() => {
        setIsLoading(false);
      }, 200);
    },
    [articles, enableReadHistory]
  );

  /**
   * Close modal
   */
  const closeModal = useCallback(() => {
    setIsOpen(false);
    setIsShareMenuOpen(false);
    setIsCopied(false);
    
    // Delay clearing article ID for smooth close animation
    setTimeout(() => {
      setCurrentArticleId(null);
    }, 300);

    // Call onClose callback
    if (onClose && typeof onClose === "function") {
      onClose();
    }
  }, [onClose]);

  /**
   * Navigate to previous article
   */
  const goToPrevious = useCallback(() => {
    if (!hasPrevious || !previousArticle) return;

    setCurrentArticleId(previousArticle.id);
    setIsShareMenuOpen(false);
    setIsCopied(false);

    // Mark as read
    if (enableReadHistory) {
      try {
        readHistoryStorage.add(previousArticle.id);
      } catch (error) {
        console.warn("Failed to mark article as read:", error);
      }
    }

    // Call onArticleChange callback
    if (onArticleChange && typeof onArticleChange === "function") {
      onArticleChange(previousArticle);
    }
  }, [hasPrevious, previousArticle, enableReadHistory, onArticleChange]);

  /**
   * Navigate to next article
   */
  const goToNext = useCallback(() => {
    if (!hasNext || !nextArticle) return;

    setCurrentArticleId(nextArticle.id);
    setIsShareMenuOpen(false);
    setIsCopied(false);

    // Mark as read
    if (enableReadHistory) {
      try {
        readHistoryStorage.add(nextArticle.id);
      } catch (error) {
        console.warn("Failed to mark article as read:", error);
      }
    }

    // Call onArticleChange callback
    if (onArticleChange && typeof onArticleChange === "function") {
      onArticleChange(nextArticle);
    }
  }, [hasNext, nextArticle, enableReadHistory, onArticleChange]);

  /**
   * Copy article link to clipboard
   */
  const copyLink = useCallback(async () => {
    if (!currentArticle) return;

    try {
      const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
      const result = await copyArticleLink(currentArticle.url, baseUrl);

      if (result.success) {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } else {
        console.error("Failed to copy link:", result.message);
      }
    } catch (error) {
      console.error("Copy link error:", error);
    }
  }, [currentArticle]);

  /**
   * Toggle share menu
   */
  const toggleShareMenu = useCallback(() => {
    setIsShareMenuOpen((prev) => !prev);
  }, []);

  /**
   * Close share menu
   */
  const closeShareMenu = useCallback(() => {
    setIsShareMenuOpen(false);
  }, []);

  /**
   * Get share links for current article
   */
  const shareLinks = useMemo(() => {
    if (!currentArticle) return {};

    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    const fullUrl = currentArticle.url.startsWith("http")
      ? currentArticle.url
      : `${baseUrl}${currentArticle.url}`;

    return generateShareLinks(fullUrl, currentArticle.title);
  }, [currentArticle]);

  /**
   * Check if article is already read
   */
  const isArticleRead = useCallback(
    (articleId) => {
      if (!enableReadHistory) return false;
      try {
        return readHistoryStorage.isRead(articleId);
      } catch (error) {
        console.warn("Failed to check read status:", error);
        return false;
      }
    },
    [enableReadHistory]
  );

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = useCallback(
    (event) => {
      if (!isOpen || !enableKeyboardNavigation) return;

      switch (event.key) {
        case "Escape":
          event.preventDefault();
          closeModal();
          break;
        case "ArrowLeft":
          event.preventDefault();
          if (hasPrevious) {
            goToPrevious();
          }
          break;
        case "ArrowRight":
          event.preventDefault();
          if (hasNext) {
            goToNext();
          }
          break;
        case "c":
        case "C":
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            copyLink();
          }
          break;
        default:
          break;
      }
    },
    [isOpen, enableKeyboardNavigation, closeModal, hasPrevious, hasNext, goToPrevious, goToNext, copyLink]
  );

  /**
   * Setup keyboard listener
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  /**
   * Prevent body scroll when modal is open
   */
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /**
   * Close share menu when clicking outside
   */
  useEffect(() => {
    if (!isShareMenuOpen) return;

    const handleClickOutside = (event) => {
      if (event.target.closest("[data-share-menu]")) return;
      closeShareMenu();
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isShareMenuOpen, closeShareMenu]);

  /**
   * Get modal classes
   */
  const getModalClasses = useCallback(() => {
    return [
      "fixed inset-0 z-50 transition-opacity duration-300",
      isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
    ].join(" ");
  }, [isOpen]);

  /**
   * Get overlay classes
   */
  const getOverlayClasses = useCallback(() => {
    return "absolute inset-0 bg-black/70 backdrop-blur-sm";
  }, []);

  /**
   * Get content classes
   */
  const getContentClasses = useCallback(() => {
    return [
      "relative z-10 max-w-4xl mx-auto mt-20 mb-10 bg-white dark:bg-gray-900 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300",
      isOpen ? "translate-y-0 scale-100" : "translate-y-10 scale-95",
      "max-h-[calc(100vh-10rem)] overflow-y-auto",
    ].join(" ");
  }, [isOpen]);

  /**
   * Get progress indicator
   */
  const getProgressIndicator = useCallback(() => {
    if (currentIndex === -1 || articles.length === 0) return "";
    return `${currentIndex + 1} / ${articles.length}`;
  }, [currentIndex, articles.length]);

  return {
    // State
    isOpen,
    currentArticle,
    currentArticleId,
    currentIndex,
    isLoading,
    isCopied,
    isShareMenuOpen,
    shareLinks,

    // Navigation
    hasPrevious,
    hasNext,
    previousArticle,
    nextArticle,

    // Actions
    openModal,
    closeModal,
    goToPrevious,
    goToNext,
    copyLink,
    toggleShareMenu,
    closeShareMenu,
    isArticleRead,

    // Helpers
    getModalClasses,
    getOverlayClasses,
    getContentClasses,
    getProgressIndicator,
  };
};