// src/components/homepage_sections/FooterSection.jsx

"use client";

import Link from "next/link";
import {
  FiMail,
  FiClock,
  FiShield,
  FiCheck,
  FiAlertCircle,
  FiLoader,
  FiExternalLink,
  FiHeart,
} from "react-icons/fi";
import { cn } from "@/lib/styleHelpers";
import { useNewsletterForm } from "@/hooks/useNewsletterForm";

/**
 * FooterSection - Komponen UI Footer & Newsletter KRONIK
 * Newsletter subscription + Footer dengan kanal, disclaimer, dan copyright
 *
 * @param {Object} props
 * @param {string} props.currentYear - Tahun copyright (default: "2026")
 */
export default function FooterSection({ currentYear = "2026" }) {
  const {
    email,
    isLoading,
    isSuccess,
    error,
    isAlreadySubscribed,
    touched,
    handleEmailChange,
    handleEmailBlur,
    handleSubmit,
    getInputClasses,
    getButtonClasses,
    getButtonText,
    getSuccessMessage,
    getErrorMessage,
  } = useNewsletterForm({
    enablePersistence: true,
    showSuccessMessage: true,
  });

  const mainChannels = [
    { label: "Politik & Kebijakan", href: "#politik" },
    { label: "Ekonomi & Energi", href: "#ekonomi" },
    { label: "Teknologi & Infrastruktur", href: "#teknologi" },
    { label: "Budaya & Arsip", href: "#budaya" },
  ];

  return (
    <footer
      id="langganan-buletin"
      className="relative bg-white dark:bg-gray-900 border-t-4 border-black"
      role="contentinfo"
    >
      {/* Newsletter Section */}
      <section
        aria-label="Langganan buletin pagi KRONIK"
        className="relative bg-amber-50 dark:bg-gray-800 border-b-4 border-black"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Info */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)] mb-5">
                <FiClock className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-black uppercase tracking-wider">
                  Buletin pagi 06.30 WIB
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black dark:text-white leading-tight mb-4">
                Lima laporan paling penting sebelum rapat pagi dimulai
              </h2>

              <p className="text-base sm:text-lg font-medium text-gray-700 dark:text-gray-300 max-w-xl">
                Dikurasi langsung oleh meja redaksi KRONIK setiap Senin hingga
                Sabtu. Tanpa iklan pop-up, dan Anda bisa berhenti berlangganan
                dalam satu klik.
              </p>

              {/* Trust Indicators */}
              <div className="mt-6 flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
                  <FiShield className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Tanpa spam</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
                  <FiCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Unsubscribe 1 klik</span>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="relative">
              <form
                onSubmit={handleSubmit}
                className="relative bg-white dark:bg-gray-900 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 sm:p-8"
                noValidate
              >
                {/* Form Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center bg-amber-400 border-2 border-black">
                    <FiMail className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-black dark:text-white">
                      Langganan gratis
                    </h3>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      Langsung ke inbox Anda setiap pagi
                    </p>
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="newsletter-email"
                    className="block text-sm font-bold text-black dark:text-white"
                  >
                    Alamat email aktif
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                    placeholder="nama@email.com"
                    disabled={isLoading || isAlreadySubscribed}
                    className={cn(
                      getInputClasses(),
                      "disabled:cursor-not-allowed disabled:opacity-60"
                    )}
                    aria-describedby="email-helper email-error"
                    aria-invalid={error && touched ? "true" : "false"}
                    autoComplete="email"
                    required
                  />

                  {/* Helper Text */}
                  <p
                    id="email-helper"
                    className="text-xs font-medium text-gray-600 dark:text-gray-400"
                  >
                    Alamat email hanya dipakai untuk pengiriman buletin harian.
                  </p>

                  {/* Error Message */}
                  {error && touched && (
                    <p
                      id="email-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400"
                    >
                      <FiAlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{error}</span>
                    </p>
                  )}

                  {/* Success Message */}
                  {isSuccess && (
                    <p
                      role="status"
                      className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400"
                    >
                      <FiCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>{getSuccessMessage()}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || isAlreadySubscribed}
                  className={cn(
                    "mt-5 w-full flex items-center justify-center gap-2",
                    getButtonClasses()
                  )}
                >
                  {isLoading && <FiLoader className="h-4 w-4 animate-spin" />}
                  {isSuccess && <FiCheck className="h-4 w-4" />}
                  <span>{getButtonText()}</span>
                </button>

                {/* Already Subscribed Indicator */}
                {isAlreadySubscribed && !isSuccess && (
                  <p className="mt-3 text-xs font-medium text-gray-600 dark:text-gray-400 text-center">
                    Anda sudah berlangganan buletin KRONIK ✨
                  </p>
                )}
              </form>

              {/* Decorative Corner */}
              <div className="absolute -top-3 -right-3 h-6 w-6 bg-amber-400 border-2 border-black hidden sm:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center bg-black text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(251,191,36,1)]">
                <span className="text-2xl font-black tracking-tighter">K</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-black dark:text-white">
                  KRONIK
                </h3>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  Portal Berita Independen
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 max-w-md leading-relaxed">
              Portal berita independen Versi 1 (Halaman Depan). Dibangun dengan
              komposisi Neo-Brutalism dan Bento Grid agar pemindaian isu publik
              terasa tegas, cepat, dan nyaman bagi mata.
            </p>

            {/* Social/Contact Placeholder */}
            <div className="mt-5 flex items-center gap-2">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
                Dibuat dengan
              </span>
              <FiHeart className="h-3.5 w-3.5 text-red-500" />
              <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
                untuk pembaca kritis
              </span>
            </div>
          </div>

          {/* Main Channels */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-black dark:text-white mb-4 flex items-center gap-2">
              <span className="h-2 w-2 bg-amber-400 border border-black"></span>
              Kanal utama
            </h4>
            <ul className="space-y-2.5">
              {mainChannels.map((channel) => (
                <li key={channel.label}>
                  <Link
                    href={channel.href}
                    className="group flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
                  >
                    <span className="h-1.5 w-1.5 bg-black dark:bg-white group-hover:bg-amber-400 transition-colors"></span>
                    <span>{channel.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Release Notes */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-black dark:text-white mb-4 flex items-center gap-2">
              <span className="h-2 w-2 bg-amber-400 border border-black"></span>
              Catatan rilis V1
            </h4>
            <div className="space-y-3 text-xs font-medium text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                Seluruh berita, kutipan, dan nama penulis pada purwarupa ini
                adalah data contoh editorial untuk demonstrasi antarmuka Versi 1.
              </p>
              <p>
                Atribusi foto contoh: Koleksi fotografi editorial berlisensi
                terbuka dari{" "}
                <a
                  href="https://unsplash.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-black dark:text-white underline underline-offset-2 hover:text-amber-600 dark:hover:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
                >
                  Unsplash
                  <FiExternalLink className="h-3 w-3" />
                </a>{" "}
                (dilengkapi fallback vektor lokal saat offline).
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t-4 border-black">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Copyright */}
            <p className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300">
              © {currentYear}{" "}
              <span className="text-black dark:text-white">
                KRONIK Media Independen
              </span>{" "}
              — Purwarupa Halaman Depan V1.
            </p>

            {/* Accessibility Badge */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <FiShield className="h-3.5 w-3.5 text-black" />
                <span className="text-[10px] sm:text-xs font-black text-black">
                  WCAG 2.2 AA
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[10px] sm:text-xs font-black text-black dark:text-white">
                  8-Point Grid
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}