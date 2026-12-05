// src/lib/svgFallback.js

/**
 * SVG Fallback utilities for KRONIK Portal Berita
 * Neo-Brutalism style fallback images when images fail to load
 */

/**
 * Generate SVG data URI for category fallback
 * @param {string} category - Category name
 * @param {string} title - Article title (optional)
 * @returns {string} SVG data URI
 */
export const getCategoryFallback = (category, title = "") => {
  const colors = {
    Politik: { bg: "#fbbf24", accent: "#000" },
    Ekonomi: { bg: "#34d399", accent: "#000" },
    Teknologi: { bg: "#38bdf8", accent: "#000" },
    Budaya: { bg: "#fb7185", accent: "#000" },
    default: { bg: "#e5e7eb", accent: "#000" },
  };

  const color = colors[category] || colors.default;
  const initials = title
    ? title
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
    : category[0].toUpperCase();

  const svg = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="600" fill="${color.bg}"/>
      <rect x="20" y="20" width="760" height="560" fill="none" stroke="${color.accent}" stroke-width="8"/>
      <text x="400" y="320" font-family="Arial, sans-serif" font-size="180" font-weight="900" fill="${color.accent}" text-anchor="middle" dominant-baseline="middle">
        ${initials}
      </text>
      <text x="400" y="480" font-family="Arial, sans-serif" font-size="32" font-weight="700" fill="${color.accent}" text-anchor="middle">
        ${category}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Generate SVG data URI for author avatar fallback
 * @param {string} name - Author name
 * @returns {string} SVG data URI
 */
export const getAuthorAvatarFallback = (name) => {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const svg = `
    <svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="56" fill="#000" stroke="#000" stroke-width="4"/>
      <text x="60" y="75" font-family="Arial, sans-serif" font-size="48" font-weight="900" fill="#fff" text-anchor="middle">
        ${initials}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Generate SVG data URI for logo fallback
 * @returns {string} SVG data URI
 */
export const getLogoFallback = () => {
  const svg = `
    <svg width="200" height="60" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="60" fill="#000"/>
      <text x="100" y="42" font-family="Arial, sans-serif" font-size="36" font-weight="900" fill="#fff" text-anchor="middle">
        KRONIK
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Generate SVG data URI for generic placeholder
 * @param {string} text - Placeholder text
 * @returns {string} SVG data URI
 */
export const getGenericPlaceholder = (text = "Gambar tidak tersedia") => {
  const svg = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="600" fill="#f3f4f6"/>
      <rect x="20" y="20" width="760" height="560" fill="none" stroke="#000" stroke-width="6" stroke-dasharray="20,10"/>
      <text x="400" y="320" font-family="Arial, sans-serif" font-size="32" font-weight="700" fill="#6b7280" text-anchor="middle">
        ${text}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Generate SVG data URI for newsletter illustration
 * @returns {string} SVG data URI
 */
export const getNewsletterIllustration = () => {
  const svg = `
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#fef3c7"/>
      <rect x="120" y="80" width="160" height="120" fill="#fbbf24" stroke="#000" stroke-width="6"/>
      <rect x="140" y="100" width="120" height="8" fill="#000"/>
      <rect x="140" y="120" width="100" height="8" fill="#000"/>
      <rect x="140" y="140" width="80" height="8" fill="#000"/>
      <circle cx="200" cy="220" r="30" fill="#000"/>
      <text x="200" y="235" font-family="Arial, sans-serif" font-size="32" font-weight="900" fill="#fbbf24" text-anchor="middle">
        ✉
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Generate SVG data URI for empty state illustration
 * @param {string} message - Empty state message
 * @returns {string} SVG data URI
 */
export const getEmptyStateIllustration = (message = "Tidak ada berita") => {
  const svg = `
    <svg width="600" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="400" fill="#f9fafb"/>
      <circle cx="300" cy="160" r="60" fill="none" stroke="#d1d5db" stroke-width="6"/>
      <line x1="340" y1="200" x2="380" y2="240" stroke="#d1d5db" stroke-width="6" stroke-linecap="round"/>
      <text x="300" y="300" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#6b7280" text-anchor="middle">
        ${message}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Generate SVG data URI for loading skeleton
 * @returns {string} SVG data URI
 */
export const getSkeletonPlaceholder = () => {
  const svg = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:#e5e7eb;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#f3f4f6;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#e5e7eb;stop-opacity:1" />
          <animate attributeName="x1" values="-100%;100%" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="x2" values="0%;200%" dur="1.5s" repeatCount="indefinite" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#gradient)"/>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/**
 * Get appropriate fallback based on context
 * @param {Object} options - Fallback options
 * @returns {string} SVG data URI
 */
export const getFallbackImage = (options = {}) => {
  const {
    type = "category",
    category = "default",
    title = "",
    author = "",
    message = "",
  } = options;

  switch (type) {
    case "category":
      return getCategoryFallback(category, title);
    case "author":
      return getAuthorAvatarFallback(author);
    case "logo":
      return getLogoFallback();
    case "newsletter":
      return getNewsletterIllustration();
    case "empty":
      return getEmptyStateIllustration(message);
    case "skeleton":
      return getSkeletonPlaceholder();
    case "generic":
    default:
      return getGenericPlaceholder(message);
  }
};

/**
 * Check if image URL is valid
 * @param {string} url - Image URL
 * @returns {boolean}
 */
export const isValidImageUrl = (url) => {
  if (!url || typeof url !== "string") return false;
  return url.startsWith("http") || url.startsWith("/") || url.startsWith("data:");
};

/**
 * Get fallback image URL if original fails
 * @param {string} originalUrl - Original image URL
 * @param {Object} options - Fallback options
 * @returns {string} Fallback image URL
 */
export const getImageWithFallback = (originalUrl, options = {}) => {
  if (isValidImageUrl(originalUrl)) {
    return originalUrl;
  }
  return getFallbackImage(options);
};