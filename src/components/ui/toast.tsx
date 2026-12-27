"use client";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";

type Kind = "success" | "error";
type Toast = { id: number; message: string; kind: Kind };
const Context = createContext<(message: string, kind?: Kind) => void>(() => {});
export const useToast = () => useContext(Context);

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const show = useCallback((message: string, kind: Kind = "success") => {
    const id = ++nextId;
    setToasts((all) => [...all, { id, message, kind }]);
    setTimeout(() => setToasts((all) => all.filter((t) => t.id !== id)), 4000);
  }, []);

  return (
    <Context.Provider value={show}>
      {children}
      <div role="status" className="fixed right-4 bottom-4 z-50 grid gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm"
          >
            {t.kind === "success" ? (
              <CircleCheck className="size-4 text-primary" />
            ) : (
              <CircleAlert className="size-4 text-danger" />
            )}
            {t.message}
          </div>
        ))}
      </div>
    </Context.Provider>
  );
}
