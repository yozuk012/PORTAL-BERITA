// src/hooks/useNavbarUI.js

import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Custom hook untuk mengelola UI state Navbar KRONIK
 * Menangani scroll behavior, mobile menu, search, dan accessibility
 */
export const useNavbarUI = (options = {}) => {
  const {
    scrollThreshold = 50,
    enableSticky = true,
    enableSearch = true,
    enableMobileMenu = true,
  } = options;

  // State management
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrollDirection, setScrollDirection] = useState("up");
  const [lastScrollY, setLastScrollY] = useState(0);

  // Refs for accessibility
  const navbarRef = useRef(null);
  const searchInputRef = useRef(null);
  const mobileMenuRef = useRef(null);

  /**
   * Handle scroll events
   */
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    // Detect scroll threshold
    if (currentScrollY > scrollThreshold) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Detect scroll direction
    if (currentScrollY > lastScrollY) {
      setScrollDirection("down");
    } else {
      setScrollDirection("up");
    }

    setLastScrollY(currentScrollY);
  }, [scrollThreshold, lastScrollY]);

  /**
   * Toggle mobile menu
   */
  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => {
      const newState = !prev;
      // Close search when opening mobile menu
      if (newState) {
        setIsSearchOpen(false);
      }
      return newState;
    });
  }, []);

  /**
   * Close mobile menu
   */
  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  /**
   * Toggle search modal
   */
  const toggleSearch = useCallback(() => {
    setIsSearchOpen((prev) => {
      const newState = !prev;
      // Close mobile menu when opening search
      if (newState) {
        setIsMobileMenuOpen(false);
      }
      return newState;
    });
  }, []);

  /**
   * Close search modal
   */
  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  /**
   * Focus search input when search opens
   */
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      // Delay focus to allow animation
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  /**
   * Toggle dark mode
   */
  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => {
      const newState = !prev;
      // Apply to document
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", newState);
        // Save to localStorage
        try {
          localStorage.setItem("kronik_v1_theme", newState ? "dark" : "light");
        } catch (error) {
          console.warn("Failed to save theme preference:", error);
        }
      }
      return newState;
    });
  }, []);

  /**
   * Initialize dark mode from localStorage
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const savedTheme = localStorage.getItem("kronik_v1_theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

      setIsDarkMode(shouldBeDark);
      if (shouldBeDark) {
        document.documentElement.classList.add("dark");
      }
    } catch (error) {
      console.warn("Failed to load theme preference:", error);
    }
  }, []);

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = useCallback(
    (event) => {
      // Escape key closes modals
      if (event.key === "Escape") {
        if (isSearchOpen) {
          closeSearch();
        }
        if (isMobileMenuOpen) {
          closeMobileMenu();
        }
      }

      // Ctrl/Cmd + K opens search
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        toggleSearch();
      }
    },
    [isSearchOpen, isMobileMenuOpen, closeSearch, closeMobileMenu, toggleSearch]
  );

  /**
   * Setup event listeners
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Scroll listener
    if (enableSticky) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      // Initial check
      handleScroll();
    }

    // Keyboard listener
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (enableSticky) {
        window.removeEventListener("scroll", handleScroll);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enableSticky, handleScroll, handleKeyDown]);

  /**
   * Prevent body scroll when mobile menu is open
   */
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen, isSearchOpen]);

  /**
   * Get navbar classes based on state
   */
  const getNavbarClasses = useCallback(() => {
    const baseClasses = "fixed top-0 left-0 right-0 z-50 transition-all duration-300";

    const stateClasses = [
      isScrolled && "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg",
      !isScrolled && "bg-white dark:bg-gray-900",
      scrollDirection === "down" && isScrolled && "-translate-y-full",
      scrollDirection === "up" && "translate-y-0",
    ]
      .filter(Boolean)
      .join(" ");

    return `${baseClasses} ${stateClasses}`;
  }, [isScrolled, scrollDirection]);

  /**
   * Get mobile menu classes
   */
  const getMobileMenuClasses = useCallback(() => {
    return [
      "fixed inset-0 z-40 bg-white dark:bg-gray-900 transition-transform duration-300",
      isMobileMenuOpen ? "translate-x-0" : "translate-x-full",
      "md:hidden",
    ].join(" ");
  }, [isMobileMenuOpen]);

  /**
   * Get search modal classes
   */
  const getSearchModalClasses = useCallback(() => {
    return [
      "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300",
      isSearchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
    ].join(" ");
  }, [isSearchOpen]);

  return {
    // State
    isScrolled,
    isMobileMenuOpen,
    isSearchOpen,
    isDarkMode,
    scrollDirection,

    // Refs
    navbarRef,
    searchInputRef,
    mobileMenuRef,

    // Actions
    toggleMobileMenu,
    closeMobileMenu,
    toggleSearch,
    closeSearch,
    toggleDarkMode,

    // Helpers
    getNavbarClasses,
    getMobileMenuClasses,
    getSearchModalClasses,
  };
};