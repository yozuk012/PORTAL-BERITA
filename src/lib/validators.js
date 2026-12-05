// src/lib/validators.js

/**
 * Validation utilities for KRONIK Portal Berita
 * Input validation, sanitization, and data integrity checks
 */

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {{isValid: boolean, message: string}}
 */
export const validateEmail = (email) => {
  if (!email || typeof email !== "string") {
    return { isValid: false, message: "Email tidak boleh kosong" };
  }

  const trimmed = email.trim();

  if (trimmed.length === 0) {
    return { isValid: false, message: "Email tidak boleh kosong" };
  }

  if (trimmed.length > 254) {
    return { isValid: false, message: "Email terlalu panjang" };
  }

  // RFC 5322 compliant email regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(trimmed)) {
    return { isValid: false, message: "Format email tidak valid" };
  }

  // Check for common disposable email domains (optional)
  const disposableDomains = [
    "tempmail.com",
    "throwaway.email",
    "guerrillamail.com",
    "mailinator.com",
  ];

  const domain = trimmed.split("@")[1]?.toLowerCase();
  if (disposableDomains.includes(domain)) {
    return {
      isValid: false,
      message: "Email sementara tidak diperbolehkan",
    };
  }

  return { isValid: true, message: "Email valid" };
};

/**
 * Validate article ID
 * @param {*} id - Article ID to validate
 * @returns {{isValid: boolean, message: string}}
 */
export const validateArticleId = (id) => {
  if (id === null || id === undefined) {
    return { isValid: false, message: "ID artikel tidak boleh kosong" };
  }

  if (typeof id === "number") {
    if (!Number.isInteger(id) || id <= 0) {
      return { isValid: false, message: "ID artikel harus bilangan bulat positif" };
    }
    return { isValid: true, message: "ID valid" };
  }

  if (typeof id === "string") {
    const parsed = parseInt(id, 10);
    if (isNaN(parsed) || parsed <= 0 || parsed.toString() !== id.trim()) {
      return { isValid: false, message: "ID artikel tidak valid" };
    }
    return { isValid: true, message: "ID valid" };
  }

  return { isValid: false, message: "Tipe ID tidak valid" };
};

/**
 * Validate category name
 * @param {string} category - Category to validate
 * @param {string[]} allowedCategories - List of allowed categories
 * @returns {{isValid: boolean, message: string}}
 */
export const validateCategory = (category, allowedCategories = []) => {
  if (!category || typeof category !== "string") {
    return { isValid: false, message: "Kategori tidak boleh kosong" };
  }

  const trimmed = category.trim();

  if (trimmed.length === 0) {
    return { isValid: false, message: "Kategori tidak boleh kosong" };
  }

  if (trimmed.length > 50) {
    return { isValid: false, message: "Kategori terlalu panjang" };
  }

  if (allowedCategories.length > 0 && !allowedCategories.includes(trimmed)) {
    return {
      isValid: false,
      message: `Kategori harus salah satu dari: ${allowedCategories.join(", ")}`,
    };
  }

  return { isValid: true, message: "Kategori valid" };
};

/**
 * Validate search query
 * @param {string} query - Search query to validate
 * @returns {{isValid: boolean, message: string, sanitized: string}}
 */
export const validateSearchQuery = (query) => {
  if (!query || typeof query !== "string") {
    return { isValid: true, message: "Query kosong", sanitized: "" };
  }

  const trimmed = query.trim();

  if (trimmed.length === 0) {
    return { isValid: true, message: "Query kosong", sanitized: "" };
  }

  if (trimmed.length < 2) {
    return {
      isValid: false,
      message: "Query terlalu pendek (minimal 2 karakter)",
      sanitized: trimmed,
    };
  }

  if (trimmed.length > 100) {
    return {
      isValid: false,
      message: "Query terlalu panjang (maksimal 100 karakter)",
      sanitized: trimmed.substring(0, 100),
    };
  }

  // Remove potentially dangerous characters
  const sanitized = trimmed.replace(/[<>{}[\]]/g, "");

  return { isValid: true, message: "Query valid", sanitized };
};

/**
 * Validate URL
 * @param {string} url - URL to validate
 * @returns {{isValid: boolean, message: string}}
 */
export const validateUrl = (url) => {
  if (!url || typeof url !== "string") {
    return { isValid: false, message: "URL tidak boleh kosong" };
  }

  const trimmed = url.trim();

  if (trimmed.length === 0) {
    return { isValid: false, message: "URL tidak boleh kosong" };
  }

  if (trimmed.length > 2048) {
    return { isValid: false, message: "URL terlalu panjang" };
  }

  try {
    const urlObj = new URL(trimmed);
    const validProtocols = ["http:", "https:"];

    if (!validProtocols.includes(urlObj.protocol)) {
      return { isValid: false, message: "Protokol URL tidak valid" };
    }

    return { isValid: true, message: "URL valid" };
  } catch (error) {
    // Check if it's a relative URL
    if (trimmed.startsWith("/")) {
      return { isValid: true, message: "URL relatif valid" };
    }
    return { isValid: false, message: "Format URL tidak valid" };
  }
};

/**
 * Validate article data structure
 * @param {Object} article - Article object to validate
 * @returns {{isValid: boolean, errors: string[]}}
 */
export const validateArticleData = (article) => {
  const errors = [];

  if (!article || typeof article !== "object") {
    return { isValid: false, errors: ["Data artikel tidak valid"] };
  }

  // Required fields
  const requiredFields = ["id", "title", "category", "author", "excerpt", "date"];

  requiredFields.forEach((field) => {
    if (!article[field]) {
      errors.push(`Field "${field}" wajib diisi`);
    }
  });

  // Validate ID
  if (article.id) {
    const idValidation = validateArticleId(article.id);
    if (!idValidation.isValid) {
      errors.push(idValidation.message);
    }
  }

  // Validate title
  if (article.title) {
    if (typeof article.title !== "string") {
      errors.push("Judul harus berupa string");
    } else if (article.title.trim().length < 10) {
      errors.push("Judul terlalu pendek (minimal 10 karakter)");
    } else if (article.title.length > 200) {
      errors.push("Judul terlalu panjang (maksimal 200 karakter)");
    }
  }

  // Validate category
  if (article.category) {
    const allowedCategories = ["Politik", "Ekonomi", "Teknologi", "Budaya"];
    const categoryValidation = validateCategory(article.category, allowedCategories);
    if (!categoryValidation.isValid) {
      errors.push(categoryValidation.message);
    }
  }

  // Validate author
  if (article.author && typeof article.author !== "string") {
    errors.push("Nama penulis harus berupa string");
  }

  // Validate excerpt
  if (article.excerpt) {
    if (typeof article.excerpt !== "string") {
      errors.push("Ringkasan harus berupa string");
    } else if (article.excerpt.length > 500) {
      errors.push("Ringkasan terlalu panjang (maksimal 500 karakter)");
    }
  }

  // Validate date
  if (article.date) {
    const dateObj = new Date(article.date);
    if (isNaN(dateObj.getTime())) {
      errors.push("Format tanggal tidak valid");
    }
  }

  // Validate optional fields
  if (article.image && typeof article.image !== "string") {
    errors.push("URL gambar harus berupa string");
  }

  if (article.readTime && typeof article.readTime !== "string") {
    errors.push("Waktu baca harus berupa string");
  }

  if (article.url) {
    const urlValidation = validateUrl(article.url);
    if (!urlValidation.isValid && !article.url.startsWith("/")) {
      errors.push(urlValidation.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Sanitize string input (remove HTML tags and dangerous characters)
 * @param {string} input - Input to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeString = (input) => {
  if (!input || typeof input !== "string") {
    return "";
  }

  return input
    .replace(/<[^>]*>/g, "") // Remove HTML tags
    .replace(/[<>{}[\]\\]/g, "") // Remove dangerous characters
    .trim();
};

/**
 * Validate and sanitize form data
 * @param {Object} formData - Form data object
 * @returns {{isValid: boolean, data: Object, errors: string[]}}
 */
export const validateFormData = (formData) => {
  const errors = [];
  const sanitizedData = {};

  if (!formData || typeof formData !== "object") {
    return { isValid: false, data: {}, errors: ["Data form tidak valid"] };
  }

  // Validate email if present
  if (formData.email !== undefined) {
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      errors.push(emailValidation.message);
    } else {
      sanitizedData.email = formData.email.trim().toLowerCase();
    }
  }

  // Validate name if present
  if (formData.name !== undefined) {
    if (!formData.name || typeof formData.name !== "string") {
      errors.push("Nama tidak boleh kosong");
    } else {
      const sanitizedName = sanitizeString(formData.name);
      if (sanitizedName.length < 2) {
        errors.push("Nama terlalu pendek");
      } else if (sanitizedName.length > 100) {
        errors.push("Nama terlalu panjang");
      } else {
        sanitizedData.name = sanitizedName;
      }
    }
  }

  // Validate message if present
  if (formData.message !== undefined) {
    if (typeof formData.message === "string") {
      const sanitizedMessage = sanitizeString(formData.message);
      if (sanitizedMessage.length > 1000) {
        errors.push("Pesan terlalu panjang (maksimal 1000 karakter)");
      } else {
        sanitizedData.message = sanitizedMessage;
      }
    }
  }

  return {
    isValid: errors.length === 0,
    data: sanitizedData,
    errors,
  };
};

/**
 * Validate date string
 * @param {string} dateString - Date string to validate
 * @returns {{isValid: boolean, message: string, date: Date|null}}
 */
export const validateDate = (dateString) => {
  if (!dateString || typeof dateString !== "string") {
    return { isValid: false, message: "Tanggal tidak valid", date: null };
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return { isValid: false, message: "Format tanggal tidak valid", date: null };
  }

  // Check if date is not in the future
  const now = new Date();
  if (date > now) {
    return { isValid: false, message: "Tanggal tidak boleh di masa depan", date };
  }

  // Check if date is not too old (e.g., before 2000)
  const minDate = new Date("2000-01-01");
  if (date < minDate) {
    return { isValid: false, message: "Tanggal terlalu lama", date };
  }

  return { isValid: true, message: "Tanggal valid", date };
};

/**
 * Validate number within range
 * @param {*} value - Value to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {{isValid: boolean, message: string, value: number|null}}
 */
export const validateNumber = (value, min = 0, max = Infinity) => {
  if (value === null || value === undefined || value === "") {
    return { isValid: false, message: "Nilai tidak boleh kosong", value: null };
  }

  const num = typeof value === "string" ? parseFloat(value) : value;

  if (isNaN(num)) {
    return { isValid: false, message: "Nilai harus berupa angka", value: null };
  }

  if (!Number.isFinite(num)) {
    return { isValid: false, message: "Nilai tidak valid", value: null };
  }

  if (num < min) {
    return { isValid: false, message: `Nilai minimal ${min}`, value: num };
  }

  if (num > max) {
    return { isValid: false, message: `Nilai maksimal ${max}`, value: num };
  }

  return { isValid: true, message: "Nilai valid", value: num };
};

/**
 * Check if value is empty (null, undefined, empty string, empty array, empty object)
 * @param {*} value - Value to check
 * @returns {boolean}
 */
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
};

/**
 * Validate file upload (for future use)
 * @param {File} file - File object
 * @param {Object} options - Validation options
 * @returns {{isValid: boolean, message: string}}
 */
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = ["image/jpeg", "image/png", "image/webp"],
  } = options;

  if (!file) {
    return { isValid: false, message: "File tidak boleh kosong" };
  }

  if (file.size > maxSize) {
    const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1);
    return {
      isValid: false,
      message: `Ukuran file terlalu besar (maksimal ${maxSizeMB}MB)`,
    };
  }

  if (!allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      message: `Tipe file tidak valid. Gunakan: ${allowedTypes.join(", ")}`,
    };
  }

  return { isValid: true, message: "File valid" };
};