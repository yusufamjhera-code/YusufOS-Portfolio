"use client";

import { FC, createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CheckCircle, AlertCircle, Info, Loader2, X } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NotificationType = "success" | "error" | "info" | "loading";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

interface NotificationContextType {
  notify: (notification: Omit<Notification, "id">) => string;
  dismiss: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const typeIcons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  loading: Loader2,
};

const typeColors = {
  success: "bg-green-500/10 border-green-500/20 text-green-500",
  error: "bg-red-500/10 border-red-500/20 text-red-500",
  info: "bg-blue-500/10 border-blue-500/20 text-blue-500",
  loading: "bg-primary/10 border-primary/20 text-primary",
};

const typeIconColors = {
  success: "text-green-500",
  error: "text-red-500",
  info: "text-blue-500",
  loading: "text-primary",
};

interface ToastProps {
  notification: Notification;
  onDismiss: (id: string) => void;
}

const Toast: FC<ToastProps> = ({ notification, onDismiss }) => {
  const Icon = typeIcons[notification.type];

  useEffect(() => {
    if (notification.duration !== 0) {
      const timer = setTimeout(() => onDismiss(notification.id), notification.duration ?? 4000);
      return () => clearTimeout(timer);
    }
  }, [notification, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex items-start gap-3 w-full max-w-sm",
        "bg-background border rounded-xl p-4 shadow-xl",
        typeColors[notification.type]
      )}
    >
      <div className={cn("flex-shrink-0 mt-0.5", typeIconColors[notification.type])}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground">{notification.title}</p>
        {notification.message && (
          <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
        )}
        {notification.action && (
          <button
            onClick={notification.action.onClick}
            className="mt-2 text-sm font-medium text-primary hover:underline"
          >
            {notification.action.label}
          </button>
        )}
      </div>
      <button
        onClick={() => onDismiss(notification.id)}
        className="flex-shrink-0 p-1 rounded-lg hover:bg-foreground/10 transition-colors"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4 text-muted-foreground" />
      </button>
    </motion.div>
  );
};

export const NotificationProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const notify = useCallback((notification: Omit<Notification, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newNotification = { ...notification, id };
    setNotifications(prev => [...prev, newNotification]);
    return id;
  }, []);

  const dismiss = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notify, dismiss }}>
      {children}
      <div
        className="fixed top-4 right-4 z-[70] flex flex-col items-end gap-3 pointer-events-none"
        role="region"
        aria-label="Notifications"
      >
        <AnimatePresence>
          {notifications.map(notification => (
            <div key={notification.id} className="pointer-events-auto w-full max-w-sm">
              <Toast notification={notification} onDismiss={dismiss} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
};

// Helper functions
export const notifySuccess = (title: string, message?: string) => {
  return { type: "success" as const, title, message, duration: 4000 };
};

export const notifyError = (title: string, message?: string) => {
  return { type: "error" as const, title, message, duration: 6000 };
};

export const notifyInfo = (title: string, message?: string) => {
  return { type: "info" as const, title, message, duration: 4000 };
};

export const notifyLoading = (title: string, message?: string) => {
  return { type: "loading" as const, title, message, duration: 0 };
};