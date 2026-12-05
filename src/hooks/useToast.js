// src/hooks/useToast.js

import { useState, useCallback, useEffect, useRef } from "react";
import { toastStorage } from "@/lib/storageUtils";

/**
 * Custom hook untuk mengelola Toast Notification KRONIK
 * Menangani toast queue, auto-dismiss, dan persistence
 */
export const useToast = (options = {}) => {
  const {
    defaultDuration = 3000,
    maxToasts = 3,
    position = "bottom-right",
    enablePersistence = true,
  } = options;

  // State management
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  /**
   * Generate unique toast ID
   */
  const generateToastId = useCallback(() => {
    toastIdRef.current += 1;
    return `toast_${Date.now()}_${toastIdRef.current}`;
  }, []);

  /**
   * Add toast to queue
   */
  const showToast = useCallback(
    (message, type = "info", duration = defaultDuration) => {
      const id = generateToastId();

      const newToast = {
        id,
        message,
        type, // success, error, info, warning
        duration,
        createdAt: Date.now(),
      };

      setToasts((prev) => {
        // Limit max toasts
        const updated = [...prev, newToast];
        if (updated.length > maxToasts) {
          return updated.slice(-maxToasts);
        }
        return updated;
      });

      // Auto-dismiss
      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [defaultDuration, maxToasts, generateToastId]
  );

  /**
   * Show success toast
   */
  const showSuccess = useCallback(
    (message, duration) => {
      return showToast(message, "success", duration);
    },
    [showToast]
  );

  /**
   * Show error toast
   */
  const showError = useCallback(
    (message, duration) => {
      return showToast(message, "error", duration);
    },
    [showToast]
  );

  /**
   * Show info toast
   */
  const showInfo = useCallback(
    (message, duration) => {
      return showToast(message, "info", duration);
    },
    [showToast]
  );

  /**
   * Show warning toast
   */
  const showWarning = useCallback(
    (message, duration) => {
      return showToast(message, "warning", duration);
    },
    [showToast]
  );

  /**
   * Dismiss specific toast
   */
  const dismissToast = useCallback(
    (id) => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));

      // Persist dismissed state if needed
      if (enablePersistence) {
        try {
          toastStorage.dismiss(id);
        } catch (error) {
          console.warn("Failed to persist toast dismissal:", error);
        }
      }
    },
    [enablePersistence]
  );

  /**
   * Dismiss all toasts
   */
  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);

  /**
   * Check if toast is already dismissed (from localStorage)
   */
  const isToastDismissed = useCallback(
    (toastId) => {
      if (!enablePersistence) return false;
      try {
        return toastStorage.isDismissed(toastId);
      } catch (error) {
        console.warn("Failed to check toast dismissal:", error);
        return false;
      }
    },
    [enablePersistence]
  );

  /**
   * Reset all dismissed toasts
   */
  const resetDismissedToasts = useCallback(() => {
    if (!enablePersistence) return;
    try {
      toastStorage.reset();
    } catch (error) {
      console.warn("Failed to reset dismissed toasts:", error);
    }
  }, [enablePersistence]);

  /**
   * Get toast classes based on type
   */
  const getToastClasses = useCallback((type = "info") => {
    const baseClasses =
      "flex items-center gap-3 px-5 py-4 border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] font-bold transition-all duration-300";

    const typeClasses = {
      success: "bg-green-400 text-black dark:bg-green-500",
      error: "bg-red-400 text-black dark:bg-red-500",
      info: "bg-sky-400 text-black dark:bg-sky-500",
      warning: "bg-amber-400 text-black dark:bg-amber-500",
    };

    return `${baseClasses} ${typeClasses[type] || typeClasses.info}`;
  }, []);

  /**
   * Get container classes based on position
   */
  const getContainerClasses = useCallback(() => {
    const positions = {
      "top-left": "top-20 left-4",
      "top-right": "top-20 right-4",
      "bottom-left": "bottom-4 left-4",
      "bottom-right": "bottom-4 right-4",
      "top-center": "top-20 left-1/2 -translate-x-1/2",
      "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
    };

    return `fixed z-50 flex flex-col gap-3 ${positions[position] || positions["bottom-right"]}`;
  }, [position]);

  /**
   * Get icon based on toast type
   */
  const getToastIcon = useCallback((type = "info") => {
    const icons = {
      success: "✓",
      error: "✕",
      info: "ℹ",
      warning: "⚠",
    };
    return icons[type] || icons.info;
  }, []);

  /**
   * Get accessible role based on type
   */
  const getToastRole = useCallback((type = "info") => {
    if (type === "error") return "alert";
    if (type === "success") return "status";
    return "status";
  }, []);

  /**
   * Handle keyboard interaction
   */
  const handleKeyDown = useCallback(
    (event, toastId) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismissToast(toastId);
      }
    },
    [dismissToast]
  );

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      setToasts([]);
    };
  }, []);

  /**
   * Get toast count
   */
  const toastCount = toasts.length;

  /**
   * Check if has active toasts
   */
  const hasActiveToasts = toastCount > 0;

  return {
    // State
    toasts,
    toastCount,
    hasActiveToasts,

    // Actions
    showToast,
    showSuccess,
    showError,
    showInfo,
    showWarning,
    dismissToast,
    dismissAll,
    isToastDismissed,
    resetDismissedToasts,

    // Helpers
    getToastClasses,
    getContainerClasses,
    getToastIcon,
    getToastRole,
    handleKeyDown,
  };
};