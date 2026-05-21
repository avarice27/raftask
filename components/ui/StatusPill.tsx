import { cx } from "@/lib/ui-utils";

export function StatusPill({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const style =
    normalized.includes("paid") || normalized.includes("active") || normalized.includes("accepted") || normalized === "high"
      ? "bg-teal/10 text-teal"
      : normalized.includes("waiting") || normalized.includes("sent") || normalized.includes("negotiating") || normalized === "medium"
        ? "bg-amber/10 text-amber"
        : normalized.includes("archived") || normalized.includes("blocked")
          ? "bg-ink/10 text-muted"
          : "bg-rose/10 text-rose";

  return (
    <span className={cx("inline-flex rounded-full px-2 py-1 text-[11px] font-medium", style)}>
      {status}
    </span>
  );
}
