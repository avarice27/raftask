"use client";

import { Bell, Command, Menu, Moon, Plus, Search, Sun } from "lucide-react";

export function Topbar({
  activeLabel,
  isDark,
  onMenu,
  onToggleTheme,
  onCreate
}: {
  activeLabel: string;
  isDark: boolean;
  onMenu: () => void;
  onToggleTheme: () => void;
  onCreate: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/86 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3">
        <button
          aria-label="Open navigation"
          className="soft-control grid h-10 w-10 place-items-center rounded-2xl border border-line bg-white/70 text-muted transition hover:text-ink lg:hidden"
          onClick={onMenu}
        >
          <Menu size={18} />
        </button>
        <div className="min-w-0">
          <p className="text-xs text-muted">Workspace</p>
          <h1 className="truncate text-xl font-semibold tracking-tight">{activeLabel}</h1>
        </div>
        <div className="soft-control ml-auto hidden min-w-[300px] max-w-[520px] flex-1 items-center gap-2 rounded-2xl border border-line bg-white/75 px-3 py-2 text-sm text-muted md:flex">
          <Search size={16} />
          <span>Search projects, invoices, notes</span>
          <kbd className="ml-auto rounded border border-line px-1.5 py-0.5 text-[11px] text-muted">
            Ctrl K
          </kbd>
        </div>
        <button className="soft-control hidden h-10 items-center gap-2 rounded-2xl border border-line bg-white/75 px-3 text-sm text-muted transition hover:-translate-y-0.5 hover:text-ink sm:flex">
          <Command size={16} />
          Command
        </button>
        <button
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="soft-control grid h-10 w-10 place-items-center rounded-2xl border border-line bg-white/75 text-muted transition hover:-translate-y-0.5 hover:text-ink"
          onClick={onToggleTheme}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button aria-label="Notifications" className="soft-control grid h-10 w-10 place-items-center rounded-2xl border border-line bg-white/75 text-muted transition hover:-translate-y-0.5 hover:text-ink">
          <Bell size={17} />
        </button>
        <button className="flex h-10 items-center gap-2 rounded-2xl bg-ink px-3 text-sm font-medium text-paper shadow-button transition hover:-translate-y-0.5 hover:bg-teal" onClick={onCreate}>
          <Plus size={16} />
          <span className="hidden sm:inline">Create</span>
        </button>
      </div>
    </header>
  );
}
