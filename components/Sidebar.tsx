"use client";

import { cx } from "@/lib/ui-utils";
import type { ViewKey } from "@/types";
import {
  BarChart3,
  BriefcaseBusiness,
  Columns3,
  Handshake,
  LayoutDashboard,
  NotebookPen,
  ReceiptText,
  Settings,
  Sparkles,
  Users,
  WalletCards,
  X
} from "lucide-react";

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "projects", label: "Projects", icon: BriefcaseBusiness },
  { key: "tasks", label: "Tasks", icon: Columns3 },
  { key: "clients", label: "Clients", icon: Users },
  { key: "deals", label: "Deals", icon: Handshake },
  { key: "billing", label: "Invoices", icon: ReceiptText },
  { key: "income", label: "Income", icon: WalletCards },
  { key: "notes", label: "Notes", icon: NotebookPen },
  { key: "reports", label: "Reports", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: Settings }
] satisfies Array<{ key: ViewKey; label: string; icon: typeof LayoutDashboard }>;

export function Sidebar({
  activeView,
  isOpen,
  onClose,
  onSelect
}: {
  activeView: ViewKey;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (view: ViewKey) => void;
}) {
  return (
    <>
      <button
        aria-label="Close navigation"
        className={cx(
          "fixed inset-0 z-30 bg-ink/25 transition lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <aside
        className={cx(
          "fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-line bg-[#f3f1eb]/95 p-4 backdrop-blur-xl transition lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-sm font-semibold text-paper">
              RT
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">RafTask</p>
              <p className="text-xs text-muted">Freelance OS</p>
            </div>
          </div>
          <button
            aria-label="Close sidebar"
            className="grid h-9 w-9 place-items-center rounded-2xl text-muted transition hover:bg-ink/5 lg:hidden"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.key === activeView;
            return (
              <button
                key={item.key}
                className={cx(
                  "flex h-10 w-full items-center gap-3 rounded-2xl px-3 text-sm transition",
                  active
                    ? "bg-ink text-paper shadow-soft"
                    : "text-muted hover:bg-white/70 hover:text-ink"
                )}
                onClick={() => onSelect(item.key)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-line bg-white/60 p-3">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
            <Sparkles size={16} className="text-teal" />
            Quick capture
          </div>
          <p className="text-xs leading-5 text-muted">
            New task, client, deal, income, invoice, and receipt flows live behind the
            creation buttons.
          </p>
        </div>
      </aside>
    </>
  );
}
