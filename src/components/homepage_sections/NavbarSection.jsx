// src/components/homepage_sections/NavbarSection.jsx

"use client";

import Link from "next/link";
import {
  FiSearch,
  FiMail,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { useNavbarUI } from "@/hooks/useNavbarUI";
import { cn } from "@/lib/styleHelpers";

/**
 * NavbarSection - Komponen UI Navbar KRONIK
 * Neo-Brutalism design dengan sticky behavior
 *
 * @param {Object} props
 * @param {string} props.currentDate - Tanggal saat ini (format: "Jumat, 4 Desember 2026")
 * @param {Function} props.onSearchToggle - Callback saat tombol search diklik
 * @param {Function} props.onNewsletterClick - Callback saat tombol newsletter diklik
 */
export default function NavbarSection({
  currentDate = "Sabtu, 5 Desember 2026",
  onSearchToggle,
  onNewsletterClick,
}) {
  const {
    isScrolled,
    isMobileMenuOpen,
    isDarkMode,
    navbarRef,
    mobileMenuRef,
    toggleMobileMenu,
    closeMobileMenu,
    toggleDarkMode,
    getNavbarClasses,
    getMobileMenuClasses,
  } = useNavbarUI({
    scrollThreshold: 50,
    enableSticky: true,
  });

  const navLinks = [
    { href: "#", label: "Beranda", isActive: true },
    { href: "#politik", label: "Politik" },
    { href: "#ekonomi", label: "Ekonomi" },
    { href: "#teknologi", label: "Teknologi" },
    { href: "#budaya", label: "Budaya" },
  ];

  const handleSearchClick = () => {
    if (onSearchToggle) {
      onSearchToggle();
    }
  };

  const handleNewsletterClick = () => {
    if (onNewsletterClick) {
      onNewsletterClick();
    }
  };

  return (
    <>
      {/* Skip to content link - Accessibility */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:border-2 focus:border-white focus:font-bold"
      >
        Lewati ke konten utama
      </a>

      {/* Main Navbar */}
      <header
        ref={navbarRef}
        className={getNavbarClasses()}
        role="banner"
        aria-label="Navigasi utama"
      >
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          aria-label="Menu utama"
        >
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo Section */}
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="group relative flex items-center gap-3 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2 rounded"
                aria-label="KRONIK - Kembali ke beranda"
              >
                {/* Logo Mark */}
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] group-hover:shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] transition-all duration-200">
                    <span className="text-2xl font-black tracking-tighter">
                      K
                    </span>
                  </div>
                </div>

                {/* Logo Text */}
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-black tracking-tight text-black dark:text-white">
                    KRONIK
                  </h1>
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-400 -mt-1">
                    Portal Berita Independen
                  </p>
                </div>
              </Link>

              {/* Date Badge - Desktop only */}
              <div className="hidden lg:flex items-center">
                <div className="px-3 py-1.5 bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-sm text-black">
                  {currentDate}
                </div>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 font-bold text-sm transition-all duration-200 border-2 border-transparent",
                    "hover:bg-black hover:text-white hover:border-black",
                    "focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2 rounded",
                    link.isActive &&
                      "bg-black text-white border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)]"
                  )}
                  aria-current={link.isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Action Buttons - Desktop */}
            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <button
                type="button"
                onClick={toggleDarkMode}
                className="hidden sm:flex h-11 w-11 items-center justify-center bg-white dark:bg-gray-800 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400"
                aria-label={
                  isDarkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
                }
                title={isDarkMode ? "Mode Terang" : "Mode Gelap"}
              >
                {isDarkMode ? (
                  <FiSun className="h-5 w-5 text-amber-500" />
                ) : (
                  <FiMoon className="h-5 w-5 text-black" />
                )}
              </button>

              {/* Search Button */}
              <button
                type="button"
                onClick={handleSearchClick}
                className="flex h-11 w-11 items-center justify-center bg-white dark:bg-gray-800 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400"
                aria-label="Cari berita"
                title="Cari berita (Ctrl+K)"
              >
                <FiSearch className="h-5 w-5 text-black dark:text-white" />
              </button>

              {/* Newsletter Button - Desktop */}
              <button
                type="button"
                onClick={handleNewsletterClick}
                className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-amber-400 text-black border-2 border-black font-bold text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
                aria-label="Langganan buletin KRONIK"
              >
                <FiMail className="h-4 w-4" />
                <span className="hidden lg:inline">Langganan Buletin</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={toggleMobileMenu}
                className="lg:hidden flex h-11 w-11 items-center justify-center bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(251,191,36,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400"
                aria-label={
                  isMobileMenuOpen ? "Tutup menu" : "Buka menu navigasi"
                }
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? (
                  <FiX className="h-6 w-6" />
                ) : (
                  <FiMenu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        className={getMobileMenuClasses()}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi mobile"
      >
        <div className="flex h-full flex-col">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b-4 border-black bg-amber-400">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center bg-black text-white border-2 border-black">
                <span className="text-xl font-black">K</span>
              </div>
              <span className="text-xl font-black text-black">KRONIK</span>
            </div>
            <button
              type="button"
              onClick={closeMobileMenu}
              className="flex h-10 w-10 items-center justify-center bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:ring-4 focus:ring-black"
              aria-label="Tutup menu"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Date */}
          <div className="px-4 py-3 bg-white dark:bg-gray-900 border-b-2 border-black">
            <div className="inline-block px-3 py-1.5 bg-amber-400 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-sm text-black">
              {currentDate}
            </div>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6 bg-white dark:bg-gray-900">
            <ul className="space-y-2" role="menu">
              {navLinks.map((link, index) => (
                <li key={link.label} role="none">
                  <Link
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={cn(
                      "flex items-center justify-between px-4 py-4 font-bold text-lg border-2 border-black transition-all duration-200",
                      "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]",
                      "focus:outline-none focus:ring-4 focus:ring-amber-400",
                      link.isActive
                        ? "bg-black text-white shadow-[5px_5px_0px_0px_rgba(251,191,36,1)]"
                        : "bg-white dark:bg-gray-800 text-black dark:text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                    )}
                    role="menuitem"
                    aria-current={link.isActive ? "page" : undefined}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <span>{link.label}</span>
                    <span className="text-2xl">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Footer */}
          <div className="px-4 py-4 border-t-4 border-black bg-white dark:bg-gray-900 space-y-3">
            {/* Dark Mode Toggle Mobile */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="flex w-full items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-bold text-sm focus:outline-none focus:ring-4 focus:ring-amber-400"
              aria-label={
                isDarkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"
              }
            >
              <span className="flex items-center gap-2">
                {isDarkMode ? (
                  <FiSun className="h-5 w-5 text-amber-500" />
                ) : (
                  <FiMoon className="h-5 w-5" />
                )}
                {isDarkMode ? "Mode Terang" : "Mode Gelap"}
              </span>
              <span className="text-xs text-gray-500">Ketuk untuk ganti</span>
            </button>

            {/* Newsletter Button Mobile */}
            <button
              type="button"
              onClick={handleNewsletterClick}
              className="flex w-full items-center justify-center gap-2 px-4 py-3 bg-amber-400 text-black border-2 border-black font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400 focus:ring-offset-2"
            >
              <FiMail className="h-5 w-5" />
              <span>Langganan Buletin Pagi</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}