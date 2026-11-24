import { createContext, useCallback, useRef, useState } from "react";

export const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const showToast = useCallback((message, type = "success") => {
    const id = (nextId.current += 1);
    setToasts((current) => [...current, { id, message, type }]);
    setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 4000);
  }, []);

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast toast-end z-50" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`alert border-0 text-sm text-white ${toast.type === "error" ? "bg-[#a8442b]" : "bg-[#17211a]"}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext>
  );
}
