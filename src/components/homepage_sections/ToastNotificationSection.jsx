// src/components/homepage_sections/ToastNotificationSection.jsx

"use client";

import {
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiAlertTriangle,
} from "react-icons/fi";
import { cn } from "@/lib/styleHelpers";
import { useToast } from "@/hooks/useToast";

/**
 * ToastNotificationSection - Komponen UI Toast Notifications KRONIK
 * Notifikasi floating dengan styling Neo-Brutalism
 *
 * @param {Object} props
 * @param {string} props.position - Posisi toast (default: "bottom-right")
 * @param {number} props.maxToasts - Jumlah maksimal toast yang ditampilkan (default: 3)
 */
export default function ToastNotificationSection({
  position = "bottom-right",
  maxToasts = 3,
}) {
  const {
    toasts,
    dismissToast,
    getToastClasses,
    getContainerClasses,
    getToastIcon,
    getToastRole,
    handleKeyDown,
  } = useToast({
    position,
    maxToasts,
    defaultDuration: 3000,
  });

  // Get icon component based on toast type
  const getIconComponent = (type) => {
    const icons = {
      success: FiCheckCircle,
      error: FiAlertCircle,
      info: FiInfo,
      warning: FiAlertTriangle,
    };
    return icons[type] || FiInfo;
  };

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      className={getContainerClasses()}
      role="region"
      aria-label="Notifikasi"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = getIconComponent(toast.type);
        const toastRole = getToastRole(toast.type);

        return (
          <div
            key={toast.id}
            className={cn(
              getToastClasses(toast.type),
              "animate-slide-in-right min-w-[300px] max-w-md"
            )}
            role={toastRole}
            aria-live={toast.type === "error" ? "assertive" : "polite"}
            aria-atomic="true"
            tabIndex={0}
            onKeyDown={(e) => handleKeyDown(e, toast.id)}
          >
            {/* Icon */}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Icon className="h-4 w-4 text-black" />
            </div>

            {/* Message */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-black leading-snug">
                {toast.message}
              </p>
              <p className="text-[10px] font-medium text-black/70 mt-0.5">
                {toast.type === "success" && "Berhasil"}
                {toast.type === "error" && "Terjadi kesalahan"}
                {toast.type === "info" && "Informasi"}
                {toast.type === "warning" && "Perhatian"}
              </p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="flex h-7 w-7 shrink-0 items-center justify-center bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-black"
              aria-label="Tutup notifikasi"
            >
              <FiX className="h-3.5 w-3.5 text-black" />
            </button>

            {/* Progress Bar (optional visual indicator) */}
            {toast.duration > 0 && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                <div
                  className="h-full bg-black animate-toast-progress"
                  style={{
                    animationDuration: `${toast.duration}ms`,
                  }}
                ></div>
              </div>
            )}
          </div>
        );
      })}

      {/* Inline CSS for animations */}
      <style jsx>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes toast-progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }

        .animate-toast-progress {
          animation: toast-progress linear;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-slide-in-right {
            animation: none;
          }
          .animate-toast-progress {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}