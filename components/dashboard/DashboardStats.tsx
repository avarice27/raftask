import { BriefcaseBusiness, CheckCircle2, CircleDollarSign, Clock3, ReceiptText, type LucideIcon } from "lucide-react";
import { cx } from "@/lib/ui-utils";

function Metric({
  label,
  value,
  detail,
  icon: Icon,
  tone
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone: "teal" | "amber" | "rose" | "ink";
}) {
  const toneClass = {
    teal: "bg-teal/10 text-teal",
    amber: "bg-amber/10 text-amber",
    rose: "bg-rose/10 text-rose",
    ink: "bg-ink/10 text-ink"
  }[tone];

  return (
    <div className="rounded-2xl border border-line bg-white/75 p-4 shadow-soft">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        <div className={cx("grid h-9 w-9 place-items-center rounded-2xl", toneClass)}>
          <Icon size={17} />
        </div>
      </div>
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted">{detail}</p>
    </div>
  );
}

export function DashboardStats({ dueToday }: { dueToday: number }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Metric label="Current month income" value="$2,350" detail="+18% from April" icon={CircleDollarSign} tone="teal" />
      <Metric label="Unpaid invoices" value="$925" detail="1 due in 6 days" icon={ReceiptText} tone="amber" />
      <Metric label="Active projects" value="3" detail="2 client-facing" icon={BriefcaseBusiness} tone="ink" />
      <Metric label="Tasks due today" value={String(dueToday)} detail="1 high priority" icon={Clock3} tone="rose" />
    </div>
  );
}

export function IncomeStats() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Metric label="Gross income" value="$2,350" detail="May 2026" icon={CircleDollarSign} tone="teal" />
      <Metric label="Platform fees" value="$88" detail="3.7% effective" icon={CircleDollarSign} tone="amber" />
      <Metric label="Net income" value="$2,262" detail="Before tax estimate" icon={CheckCircle2} tone="ink" />
    </div>
  );
}
