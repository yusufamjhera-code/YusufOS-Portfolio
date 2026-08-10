"use client";

import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
}

interface AppWindowProps {
  appName: string;
  menu?: string[];
  tabs?: Tab[];
  sidebar?: ReactNode;
  sidebarWidth?: string;
  statusbar?: ReactNode;
  accent?: string;
  tilt?: "left" | "right" | "slight" | "none";
  className?: string;
  bodyClassName?: string;
  background?: ReactNode;
  children: ReactNode;
}

export const AppWindow: FC<AppWindowProps> = ({
  appName,
  menu = ["File", "Edit", "View", "Help"],
  tabs,
  sidebar,
  sidebarWidth = "w-56",
  statusbar,
  accent = "#4ec9b0",
  tilt = "none",
  className,
  bodyClassName,
  background,
  children,
}) => {
  return (
    <div
      className={cn("app-window", `win-tilt-${tilt}`, className)}
      style={{ "--app-accent": accent } as React.CSSProperties}
    >
      {/* Background layer (renders behind all window content) */}
      {background && (
        <div className="app-window-bg-layer" aria-hidden="true">
          {background}
        </div>
      )}
      {/* Title Bar */}
      <div className="flex items-center gap-3 px-4 h-9 border-b border-white/5 bg-[#252526] rounded-t-[10px]">
        <div className="win-dots" aria-hidden="true">
          <span className="win-dot-red" />
          <span className="win-dot-yellow" />
          <span className="win-dot-green" />
        </div>
        <div className="flex-1 text-center font-mono text-xs text-text-muted select-none truncate">
          {appName}
        </div>
        <div className="w-14" aria-hidden="true" />
      </div>

      {/* Menu Bar */}
      <div className="win-menubar">
        <span className="win-app-name" style={{ color: accent }}>
          {appName}
        </span>
        {menu.map((item) => (
          <button key={item} tabIndex={-1}>
            {item}
          </button>
        ))}
      </div>

      {/* Tabs */}
      {tabs && tabs.length > 0 && (
        <div className="win-tabs" role="tablist">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              role="tab"
              aria-selected={tab.active}
              className={cn("win-tab", tab.active && "win-tab-active")}
            >
              {tab.active && <span className="win-tab-dot" aria-hidden="true" />}
              {tab.icon}
              {tab.label}
            </div>
          ))}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 min-h-0 items-stretch">
        {sidebar && (
          <aside className={cn("win-sidebar flex-shrink-0 hidden sm:block", sidebarWidth)}>
            {sidebar}
          </aside>
        )}
        <div className={cn("flex-1 min-w-0", bodyClassName)}>{children}</div>
      </div>

      {/* Status Bar */}
      {statusbar && (
        <div className="win-statusbar">
          <div className="win-status-group">
            <span>{statusbar}</span>
          </div>
          <div className="win-status-group">
            <span className="win-status-sep">UTF-8</span>
            <span className="win-status-sep">LF</span>
            <span>Ln 1, Col 1</span>
          </div>
        </div>
      )}
    </div>
  );
};
