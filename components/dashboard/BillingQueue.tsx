import type { InvoiceItem } from "@/types";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";
import { StatusPill } from "@/components/ui/StatusPill";

export function BillingQueue({ invoices }: { invoices: InvoiceItem[] }) {
  return (
    <WorkspacePanel title="Billing queue" action="Open invoices">
      <div className="space-y-3">
        {invoices.map((invoice) => (
          <div key={invoice.number} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{invoice.number}</p>
              <p className="text-xs text-muted">{invoice.client} / Due {invoice.due}</p>
            </div>
            <div className="text-right">
              <StatusPill status={invoice.status} />
              <p className="mt-1 text-sm font-semibold">{invoice.total}</p>
            </div>
          </div>
        ))}
      </div>
    </WorkspacePanel>
  );
}
