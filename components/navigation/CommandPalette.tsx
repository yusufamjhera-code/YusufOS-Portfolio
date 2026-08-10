"use client";

import { FC, ReactNode, useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Search, X } from "lucide-react";
import { useMotion } from "@/components/providers/MotionProvider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface CommandItem {
  id: string;
  name: string;
  description?: string;
  icon?: ReactNode;
  keywords?: string[];
  shortcut?: string;
  group?: string;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  commands: CommandItem[];
  className?: string;
}

export const CommandPalette: FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  commands,
  className,
}) => {
  const { reducedMotion } = useMotion();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [wasOpen, setWasOpen] = useState(isOpen);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  if (wasOpen !== isOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setSearchQuery("");
      setActiveIndex(0);
    }
  }

  const groupedCommands = useMemo(() => {
    const filtered = commands.filter((command) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      const matchesName = command.name.toLowerCase().includes(query);
      const matchesDescription = command.description?.toLowerCase().includes(query) ?? false;
      const matchesKeywords = command.keywords?.some((keyword) =>
        keyword.toLowerCase().includes(query)
      ) ?? false;
      return matchesName || matchesDescription || matchesKeywords;
    });

    const groups = new Map<string, CommandItem[]>();
    filtered.forEach((command) => {
      const group = command.group ?? "Commands";
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group)!.push(command);
    });
    return Array.from(groups.entries());
  }, [commands, searchQuery]);

  const flatCommands = useMemo(
    () => groupedCommands.flatMap(([, items]) => items),
    [groupedCommands]
  );

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    const activeElement = listRef.current?.querySelector<HTMLElement>(`[data-command-index="${activeIndex}"]`);
    activeElement?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const runCommand = (command: CommandItem) => {
    command.action();
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (flatCommands.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatCommands.length) % flatCommands.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(flatCommands[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          onKeyDown={handleKeyDown}
        >
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className={cn(
              "relative w-full max-w-2xl",
              "bg-background rounded-xl border border-border shadow-xl",
              className
            )}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold">Command Palette</h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-md hover:bg-accent/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="command-palette-list"
                  aria-activedescendant={flatCommands[activeIndex] ? `command-${flatCommands[activeIndex].id}` : undefined}
                  placeholder="Search commands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={cn(
                    "w-full pl-10 pr-4 py-2 rounded-md border border-input bg-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    "disabled:cursor-not-allowed disabled:opacity-50"
                  )}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground hover:text-foreground"
                    aria-label="Clear search"
                  >
                    <Search className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="mt-2">
                {flatCommands.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">
                    No commands found
                  </p>
                ) : (
                  <div
                    id="command-palette-list"
                    ref={listRef}
                    className="space-y-4 max-h-[50vh] overflow-y-auto pr-1"
                  >
                    {groupedCommands.map(([group, items]) => (
                      <div key={group}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 mb-1.5 px-2">
                          {group}
                        </p>
                        <div className="space-y-1">
                          {items.map((command) => {
                            const index = flatCommands.findIndex((c) => c.id === command.id);
                            const isActive = index === activeIndex;
                            return (
                              <div
                                key={command.id}
                                id={`command-${command.id}`}
                                data-command-index={index}
                                role="option"
                                aria-selected={isActive}
                                tabIndex={-1}
                                className={cn(
                                  "flex items-center gap-3 rounded-md p-2 cursor-pointer transition-colors",
                                  isActive
                                    ? "bg-accent/20 ring-1 ring-ring"
                                    : "hover:bg-accent/10"
                                )}
                                onMouseMove={() => setActiveIndex(index)}
                                onClick={() => runCommand(command)}
                              >
                                {command.icon && (
                                  <div className="h-5 w-5 flex items-center justify-center text-primary shrink-0">
                                    {command.icon}
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <h3 className="font-medium text-foreground">{command.name}</h3>
                                  {command.description && (
                                    <p className="text-sm text-muted-foreground truncate">{command.description}</p>
                                  )}
                                </div>
                                {command.shortcut && (
                                  <kbd className="ml-auto text-xs text-muted-foreground shrink-0">{command.shortcut}</kbd>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 text-center text-xs text-muted-foreground">
                <kbd>⌘</kbd> + <kbd>K</kbd> to open • <kbd>↑</kbd><kbd>↓</kbd> to navigate • <kbd>Enter</kbd> to run • <kbd>Esc</kbd> to close
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
