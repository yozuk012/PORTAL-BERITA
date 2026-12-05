// src/lib/clipboardUtils.js

/**
 * Copy text to clipboard using modern Clipboard API with fallback
 * @param {string} text - Text to copy
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const copyToClipboard = async (text) => {
  if (!text) {
    return { success: false, message: "Teks tidak boleh kosong" };
  }

  try {
    // Modern Clipboard API
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return { success: true, message: "Tautan berhasil disalin" };
    }

    // Fallback for older browsers or non-secure contexts
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.width = "2em";
    textArea.style.height = "2em";
    textArea.style.padding = "0";
    textArea.style.border = "none";
    textArea.style.outline = "none";
    textArea.style.boxShadow = "none";
    textArea.style.background = "transparent";
    textArea.style.opacity = "0";

    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);

    if (successful) {
      return { success: true, message: "Tautan berhasil disalin" };
    } else {
      return { success: false, message: "Gagal menyalin tautan" };
    }
  } catch (error) {
    console.error("Clipboard error:", error);
    return { success: false, message: "Gagal menyalin tautan" };
  }
};

/**
 * Copy article link to clipboard
 * @param {string} articleUrl - Article URL or path
 * @param {string} baseUrl - Base URL of the site
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const copyArticleLink = async (articleUrl, baseUrl = "") => {
  const fullUrl = articleUrl.startsWith("http")
    ? articleUrl
    : `${baseUrl}${articleUrl}`;

  return await copyToClipboard(fullUrl);
};

/**
 * Generate share links for different platforms
 * @param {string} url - URL to share
 * @param {string} title - Title of the article
 * @returns {Object} Share links for various platforms
 */
export const generateShareLinks = (url, title) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
  };
};

/**
 * Check if clipboard API is available
 * @returns {boolean}
 */
export const isClipboardAvailable = () => {
  return !!(navigator.clipboard && window.isSecureContext);
};