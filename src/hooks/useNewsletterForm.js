// src/hooks/useNewsletterForm.js

import { useState, useCallback, useEffect } from "react";
import { validateEmail } from "@/lib/validators";
import { newsletterStorage } from "@/lib/storageUtils";

/**
 * Custom hook untuk mengelola form newsletter subscription KRONIK
 * Menangani validasi email, submission, dan persistence
 */
export const useNewsletterForm = (options = {}) => {
  const {
    onSuccess,
    onError,
    enablePersistence = true,
    showSuccessMessage = true,
  } = options;

  // State management
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isAlreadySubscribed, setIsAlreadySubscribed] = useState(false);
  const [touched, setTouched] = useState(false);

  /**
   * Check if user is already subscribed on mount
   */
  useEffect(() => {
    if (typeof window === "undefined" || !enablePersistence) return;

    try {
      const subscribed = newsletterStorage.hasSubscribed();
      setIsAlreadySubscribed(subscribed);
      
      if (subscribed) {
        const savedEmail = newsletterStorage.get();
        if (savedEmail) {
          setEmail(savedEmail);
        }
      }
    } catch (error) {
      console.warn("Failed to check subscription status:", error);
    }
  }, [enablePersistence]);

  /**
   * Set email value
   */
  const setEmailValue = useCallback((value) => {
    if (typeof value !== "string") {
      console.warn("Email must be a string");
      return;
    }

    setEmail(value);
    setError(""); // Clear error when user types
    setTouched(true);
  }, []);

  /**
   * Validate email format
   */
  const validateEmailField = useCallback(() => {
    if (!touched) return true; // Don't validate if not touched yet

    const validation = validateEmail(email);
    
    if (!validation.isValid) {
      setError(validation.message);
      return false;
    }

    setError("");
    return true;
  }, [email, touched]);

  /**
   * Handle email input change
   */
  const handleEmailChange = useCallback(
    (event) => {
      const value = event.target.value;
      setEmailValue(value);
    },
    [setEmailValue]
  );

  /**
   * Handle email input blur (for validation)
   */
  const handleEmailBlur = useCallback(() => {
    setTouched(true);
    validateEmailField();
  }, [validateEmailField]);

  /**
   * Submit newsletter form
   */
  const handleSubmit = useCallback(
    async (event) => {
      if (event) {
        event.preventDefault();
      }

      // Prevent double submission
      if (isLoading) return;

      // Validate email
      const isValid = validateEmailField();
      if (!isValid) {
        return;
      }

      // Check if already subscribed
      if (isAlreadySubscribed) {
        setError("Anda sudah berlangganan buletin KRONIK");
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Save to localStorage
        if (enablePersistence) {
          const saved = newsletterStorage.set(email.trim().toLowerCase());
          
          if (!saved) {
            throw new Error("Gagal menyimpan data langganan");
          }
        }

        // Update state
        setIsSuccess(true);
        setIsAlreadySubscribed(true);

        // Call onSuccess callback
        if (onSuccess && typeof onSuccess === "function") {
          onSuccess(email);
        }

        // Clear email input after success
        setTimeout(() => {
          setEmail("");
          setTouched(false);
        }, 500);

      } catch (err) {
        console.error("Newsletter subscription error:", err);
        
        const errorMessage = err.message || "Gagal berlangganan. Silakan coba lagi.";
        setError(errorMessage);
        setIsSuccess(false);

        // Call onError callback
        if (onError && typeof onError === "function") {
          onError(err);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [email, isLoading, isAlreadySubscribed, enablePersistence, onSuccess, onError, validateEmailField]
  );

  /**
   * Reset form to initial state
   */
  const resetForm = useCallback(() => {
    setEmail("");
    setError("");
    setIsSuccess(false);
    setIsLoading(false);
    setTouched(false);
  }, []);

  /**
   * Unsubscribe (remove from localStorage)
   */
  const unsubscribe = useCallback(() => {
    if (typeof window === "undefined" || !enablePersistence) return;

    try {
      newsletterStorage.remove();
      setIsAlreadySubscribed(false);
      resetForm();
    } catch (error) {
      console.warn("Failed to unsubscribe:", error);
    }
  }, [enablePersistence, resetForm]);

  /**
   * Get form state for UI
   */
  const getFormState = useCallback(() => {
    return {
      email,
      isLoading,
      isSuccess,
      error,
      isAlreadySubscribed,
      touched,
      isValid: validateEmail(email).isValid,
    };
  }, [email, isLoading, isSuccess, error, isAlreadySubscribed, touched]);

  /**
   * Get input classes based on state
   */
  const getInputClasses = useCallback(() => {
    const baseClasses = "w-full px-4 py-3 border-2 border-black font-medium focus:outline-none focus:ring-4 focus:ring-amber-400 transition-all";
    
    if (error && touched) {
      return `${baseClasses} bg-red-50 border-red-500 dark:bg-red-900/20 dark:border-red-500`;
    }
    
    if (isSuccess) {
      return `${baseClasses} bg-green-50 border-green-500 dark:bg-green-900/20 dark:border-green-500`;
    }
    
    return `${baseClasses} bg-white dark:bg-gray-800 dark:border-gray-600`;
  }, [error, touched, isSuccess]);

  /**
   * Get button classes based on state
   */
  const getButtonClasses = useCallback(() => {
    const baseClasses = "px-6 py-3 font-bold border-2 border-black transition-all focus:outline-none focus:ring-4 focus:ring-amber-400";
    
    if (isLoading) {
      return `${baseClasses} bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400`;
    }
    
    if (isSuccess) {
      return `${baseClasses} bg-green-500 text-white hover:bg-green-600 dark:bg-green-600`;
    }
    
    return `${baseClasses} bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200`;
  }, [isLoading, isSuccess]);

  /**
   * Get button text based on state
   */
  const getButtonText = useCallback(() => {
    if (isLoading) return "Memproses...";
    if (isSuccess) return "Berhasil!";
    if (isAlreadySubscribed) return "Sudah Berlangganan";
    return "Langganan Gratis";
  }, [isLoading, isSuccess, isAlreadySubscribed]);

  /**
   * Get success message
   */
  const getSuccessMessage = useCallback(() => {
    if (!showSuccessMessage || !isSuccess) return "";
    return "Terima kasih! Anda akan menerima buletin pagi KRONIK setiap hari.";
  }, [isSuccess, showSuccessMessage]);

  /**
   * Get error message
   */
  const getErrorMessage = useCallback(() => {
    if (!error) return "";
    return error;
  }, [error]);

  return {
    // State
    email,
    isLoading,
    isSuccess,
    error,
    isAlreadySubscribed,
    touched,

    // Actions
    setEmail: setEmailValue,
    handleEmailChange,
    handleEmailBlur,
    handleSubmit,
    resetForm,
    unsubscribe,
    validateEmail: validateEmailField,

    // Helpers
    getFormState,
    getInputClasses,
    getButtonClasses,
    getButtonText,
    getSuccessMessage,
    getErrorMessage,
  };
};