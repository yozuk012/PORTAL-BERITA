// src/lib/styleHelpers.js

/**
 * Style helper utilities for KRONIK Portal Berita
 * Neo-Brutalism design system helpers
 */

/**
 * Conditional class name helper (like clsx/classnames)
 * @param  {...any} classes - Class names, objects, or arrays
 * @returns {string} Joined class names
 */
export const cn = (...classes) => {
  return classes
    .flat()
    .filter((cls) => {
      if (!cls) return false;
      if (typeof cls === "string") return cls.trim() !== "";
      if (typeof cls === "object") return Object.values(cls).some(Boolean);
      return false;
    })
    .map((cls) => {
      if (typeof cls === "string") return cls.trim();
      if (typeof cls === "object") {
        return Object.entries(cls)
          .filter(([, value]) => value)
          .map(([key]) => key)
          .join(" ");
      }
      return "";
    })
    .join(" ");
};

/**
 * Get category badge color classes (Neo-Brutalism style)
 * @param {string} category - Category name
 * @returns {string} Tailwind classes for badge
 */
export const getCategoryColor = (category) => {
  const colors = {
    Politik: "bg-amber-400 text-black border-black",
    Ekonomi: "bg-emerald-400 text-black border-black",
    Teknologi: "bg-sky-400 text-black border-black",
    Budaya: "bg-rose-400 text-black border-black",
    default: "bg-gray-200 text-black border-black",
  };
  return colors[category] || colors.default;
};

/**
 * Get category text color for dark mode
 * @param {string} category
 * @returns {string}
 */
export const getCategoryColorDark = (category) => {
  const colors = {
    Politik: "bg-amber-500 text-black border-black",
    Ekonomi: "bg-emerald-500 text-black border-black",
    Teknologi: "bg-sky-500 text-black border-black",
    Budaya: "bg-rose-500 text-black border-black",
    default: "bg-gray-600 text-white border-white",
  };
  return colors[category] || colors.default;
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum character length
 * @returns {string}
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "…";
};

/**
 * Format date to Indonesian locale
 * @param {string} dateString - ISO date string
 * @param {Object} options - Format options
 * @returns {string}
 */
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return "";
  const { withYear = false, short = false } = options;

  const date = new Date(dateString);
  const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  if (short) {
    return `${day} ${month.substring(0, 3)}${withYear ? ` ${year}` : ""}`;
  }

  return `${day} ${month}${withYear ? ` ${year}` : ""}`;
};

/**
 * Format time to 24-hour format
 * @param {string} timeString - Time string (HH:MM)
 * @returns {string}
 */
export const formatTime = (timeString) => {
  if (!timeString) return "";
  return timeString;
};

/**
 * Get relative time (e.g., "2 jam lalu")
 * @param {string} dateString - ISO date string
 * @returns {string}
 */
export const getRelativeTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Baru saja";
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;
  return formatDate(dateString, { withYear: true });
};

/**
 * Generate shadow classes for Neo-Brutalism cards
 * @param {string} size - Shadow size (sm, md, lg, xl)
 * @returns {string}
 */
export const getBrutalistShadow = (size = "md") => {
  const shadows = {
    sm: "shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]",
    md: "shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]",
    lg: "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
    xl: "shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]",
  };
  return shadows[size] || shadows.md;
};

/**
 * Generate hover effect for Neo-Brutalism cards
 * @returns {string}
 */
export const getBrutalistHover = () => {
  return "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(0,0,0,1)] transition-all duration-200";
};

/**
 * Get border classes for Neo-Brutalism
 * @param {string} width - Border width (thin, medium, thick)
 * @returns {string}
 */
export const getBrutalistBorder = (width = "medium") => {
  const borders = {
    thin: "border-2 border-black",
    medium: "border-3 border-black",
    thick: "border-4 border-black",
  };
  return borders[width] || borders.medium;
};

/**
 * Clamp text lines with CSS line-clamp
 * @param {number} lines - Number of lines
 * @returns {string}
 */
export const lineClamp = (lines = 2) => {
  return `line-clamp-${lines}`;
};

/**
 * Generate responsive grid classes for Bento layout
 * @param {Object} options - Grid options
 * @returns {string}
 */
export const getBentoGrid = (options = {}) => {
  const {
    cols = 3,
    gap = "md",
    mobileCols = 1,
    tabletCols = 2,
  } = options;

  const gaps = {
    sm: "gap-3",
    md: "gap-4",
    lg: "gap-6",
  };

  return cn(
    "grid",
    `grid-cols-${mobileCols}`,
    `md:grid-cols-${tabletCols}`,
    `lg:grid-cols-${cols}`,
    gaps[gap] || gaps.md
  );
};

/**
 * Check if element should be visible based on scroll position
 * @param {number} scrollY - Current scroll position
 * @param {number} threshold - Visibility threshold
 * @returns {boolean}
 */
export const isVisibleOnScroll = (scrollY, threshold = 100) => {
  return scrollY > threshold;
};

/**
 * Generate animation classes
 * @param {string} type - Animation type
 * @returns {string}
 */
export const getAnimation = (type = "fadeIn") => {
  const animations = {
    fadeIn: "animate-fadeIn",
    slideUp: "animate-slideUp",
    slideDown: "animate-slideDown",
    scaleIn: "animate-scaleIn",
  };
  return animations[type] || animations.fadeIn;
};

/**
 * Get text size classes based on context
 * @param {string} context - Context (heading, body, caption, small)
 * @returns {string}
 */
export const getTextSize = (context = "body") => {
  const sizes = {
    heading: "text-2xl md:text-3xl lg:text-4xl font-black",
    subheading: "text-xl md:text-2xl font-bold",
    body: "text-base md:text-lg",
    caption: "text-sm md:text-base",
    small: "text-xs md:text-sm",
  };
  return sizes[context] || sizes.body;
};

/**
 * Generate focus ring classes for accessibility
 * @returns {string}
 */
export const getFocusRing = () => {
  return "focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-amber-400 focus:ring-offset-white dark:focus:ring-offset-gray-900";
};

/**
 * Generate button style classes
 * @param {string} variant - Button variant (primary, secondary, ghost)
 * @param {string} size - Button size (sm, md, lg)
 * @returns {string}
 */
export const getButtonStyle = (variant = "primary", size = "md") => {
  const variants = {
    primary: "bg-black text-white border-2 border-black hover:bg-gray-800",
    secondary: "bg-white text-black border-2 border-black hover:bg-gray-100",
    ghost: "bg-transparent text-black border-2 border-transparent hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };

  return cn(
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    "font-bold border-2 border-black",
    getBrutalistShadow("sm"),
    getBrutalistHover(),
    getFocusRing()
  );
};

/**
 * Merge multiple style objects
 * @param  {...Object} styles - Style objects
 * @returns {Object}
 */
export const mergeStyles = (...styles) => {
  return Object.assign({}, ...styles);
};

/**
 * Get opacity class based on state
 * @param {boolean} isActive - Whether element is active
 * @returns {string}
 */
export const getOpacity = (isActive = true) => {
  return isActive ? "opacity-100" : "opacity-50";
};