import type { CreateKind, CurrencyCode, ViewKey } from "@/types";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatMoney(value: string | null, currency: CurrencyCode = "USD") {
  const numeric = Number(String(value ?? "0").replace(/[^0-9.]/g, ""));
  const safeValue = Number.isFinite(numeric) ? numeric : 0;

  if (currency === "IDR") {
    return `Rp ${Math.round(safeValue).toLocaleString("id-ID")}`;
  }

  return `$${safeValue.toLocaleString("en-US")}`;
}

export function createKindForView(view: ViewKey): CreateKind {
  const map: Partial<Record<ViewKey, CreateKind>> = {
    dashboard: "task",
    projects: "project",
    tasks: "task",
    clients: "client",
    deals: "deal",
    billing: "invoice",
    income: "income",
    notes: "note"
  };
  return map[view] ?? "task";
}

export function moneyToNumber(value: string) {
  return Number(value.replace(/[^0-9.-]/g, "")) || 0;
}
