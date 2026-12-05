// src/lib/storageUtils.js

/**
 * Safe localStorage wrapper for Next.js (SSR-safe)
 * All operations are wrapped in try-catch to handle:
 * - SSR (window undefined)
 * - Private browsing / quota exceeded
 * - Disabled localStorage
 */

const STORAGE_PREFIX = "kronik_v1_";

/**
 * Check if localStorage is available
 * @returns {boolean}
 */
export const isStorageAvailable = () => {
  if (typeof window === "undefined") return false;
  try {
    const testKey = `${STORAGE_PREFIX}__test__`;
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};

/**
 * Get item from localStorage with JSON parsing
 * @param {string} key - Storage key (will be prefixed automatically)
 * @param {*} defaultValue - Default value if key not found
 * @returns {*}
 */
export const getStorageItem = (key, defaultValue = null) => {
  if (!isStorageAvailable()) return defaultValue;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (raw === null) return defaultValue;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`[storageUtils] Failed to read key "${key}":`, error);
    return defaultValue;
  }
};

/**
 * Set item to localStorage with JSON serialization
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} - Success status
 */
export const setStorageItem = (key, value) => {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[storageUtils] Failed to write key "${key}":`, error);
    return false;
  }
};

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 * @returns {boolean}
 */
export const removeStorageItem = (key) => {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    return true;
  } catch (error) {
    console.warn(`[storageUtils] Failed to remove key "${key}":`, error);
    return false;
  }
};

/**
 * Clear all KRONIK-related storage items
 * @returns {boolean}
 */
export const clearAllStorage = () => {
  if (!isStorageAvailable()) return false;
  try {
    const keysToRemove = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.warn("[storageUtils] Failed to clear storage:", error);
    return false;
  }
};

/* =========================================================
 * DOMAIN-SPECIFIC HELPERS
 * =======================================================*/

/**
 * Newsletter subscription
 */
export const newsletterStorage = {
  KEY: "newsletter_email",
  get: () => getStorageItem("newsletter_email", null),
  set: (email) => setStorageItem("newsletter_email", email),
  remove: () => removeStorageItem("newsletter_email"),
  hasSubscribed: () => !!getStorageItem("newsletter_email"),
};

/**
 * Active category filter
 */
export const filterStorage = {
  KEY: "active_category",
  get: () => getStorageItem("active_category", "Semua"),
  set: (category) => setStorageItem("active_category", category),
};

/**
 * Read articles history (for "already read" indicator)
 */
export const readHistoryStorage = {
  KEY: "read_articles",
  MAX_ITEMS: 50,
  get: () => getStorageItem("read_articles", []),
  add: (articleId) => {
    const current = getStorageItem("read_articles", []);
    if (!Array.isArray(current)) return false;
    if (current.includes(articleId)) return true;
    const updated = [articleId, ...current].slice(0, 50);
    return setStorageItem("read_articles", updated);
  },
  isRead: (articleId) => {
    const current = getStorageItem("read_articles", []);
    return Array.isArray(current) && current.includes(articleId);
  },
  clear: () => removeStorageItem("read_articles"),
};

/**
 * Theme preference (light/dark)
 */
export const themeStorage = {
  KEY: "theme",
  get: () => getStorageItem("theme", "light"),
  set: (theme) => setStorageItem("theme", theme),
};

/**
 * Toast notification dismissal state
 */
export const toastStorage = {
  KEY: "dismissed_toasts",
  get: () => getStorageItem("dismissed_toasts", []),
  dismiss: (toastId) => {
    const current = getStorageItem("dismissed_toasts", []);
    if (!Array.isArray(current)) return false;
    if (current.includes(toastId)) return true;
    const updated = [...current, toastId];
    return setStorageItem("dismissed_toasts", updated);
  },
  isDismissed: (toastId) => {
    const current = getStorageItem("dismissed_toasts", []);
    return Array.isArray(current) && current.includes(toastId);
  },
  reset: () => removeStorageItem("dismissed_toasts"),
};