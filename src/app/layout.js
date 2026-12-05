// src/app/layout.js

import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "KRONIK — Portal Berita Independen & Analisis Kebijakan",
    template: "%s | KRONIK",
  },
  description:
    "Portal berita independen dengan komposisi Neo-Brutalism dan Bento Grid. Liputan tegas, cepat, dan nyaman untuk isu politik, ekonomi, teknologi, dan budaya.",
  keywords: ["KRONIK", "portal berita", "berita independen"],
  authors: [{ name: "Meja Redaksi KRONIK" }],
  creator: "KRONIK Media Independen",
  publisher: "KRONIK",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "KRONIK",
    title: "KRONIK — Portal Berita Independen",
    description: "Liputan isu publik dengan komposisi Neo-Brutalism.",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbbf24" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Inline script untuk apply dark class SEBELUM hydration
 * Mencegah flash of unstyled content (FOUC) dan sync dengan localStorage
 */
const themeScript = `
  (function() {
    try {
      var storageKey = 'kronik_v1_theme';
      var saved = localStorage.getItem(storageKey);
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var isDark = saved === 'dark' || (!saved && prefersDark);
      
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      console.warn('Theme init error:', e);
    }
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Inline script untuk dark mode - HARUS di <head> sebelum body */}
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body
        className="min-h-screen bg-white text-black antialiased dark:bg-gray-900 dark:text-white font-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}