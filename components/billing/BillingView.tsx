import { Download, Send } from "lucide-react";
import type { InvoiceItem } from "@/types";
import { DataTable } from "@/components/ui/DataTable";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function BillingView({ invoices, onCreate }: { invoices: InvoiceItem[]; onCreate: () => void }) {
  return (
    <div className="space-y-5">
      <SectionHeader
        eyebrow="Billing"
        title="Invoices and receipts ready to send"
        action={<button className="rounded-2xl bg-teal px-3 py-2 text-sm font-medium text-white" onClick={onCreate}>New invoice</button>}
      />
      <div className="grid gap-4 xl:grid-cols-[1fr_420px]">
        <WorkspacePanel title="Billing documents">
          <div className="overflow-hidden rounded-2xl border border-line">
            <DataTable
              headers={["Number", "Client", "Status", "Due", "Total"]}
              rows={invoices.map((invoice) => [
                invoice.number,
                invoice.client,
                <StatusPill key={invoice.status} status={invoice.status} />,
                invoice.due,
                invoice.total
              ])}
            />
          </div>
        </WorkspacePanel>
        <InvoicePreview />
      </div>
    </div>
  );
}

function InvoicePreview() {
  return (
    <section className="rounded-2xl border border-line bg-[#fffdf8] p-5 shadow-soft">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-teal">Invoice preview</p>
          <h3 className="mt-2 text-2xl font-semibold">RFT-INV-2026-0007</h3>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-paper">RT</div>
      </div>
      <div className="grid grid-cols-2 gap-4 border-y border-line py-4 text-sm">
        <div>
          <p className="text-muted">Bill to</p>
          <p className="font-medium">LedgerLite</p>
        </div>
        <div className="text-right">
          <p className="text-muted">Due</p>
          <p className="font-medium">May 18, 2026</p>
        </div>
      </div>
      <div className="my-5 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <span>Dashboard UX pass</span>
          <span className="font-medium">$750</span>
        </div>
        <div className="flex justify-between gap-4">
          <span>Reporting empty states</span>
          <span className="font-medium">$175</span>
        </div>
      </div>
      <div className="border-t border-line pt-4">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total due</span>
          <span>$925</span>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-ink py-2 text-sm font-medium text-paper">
            <Download size={15} />
            PDF
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-line py-2 text-sm font-medium">
            <Send size={15} />
            Send
          </button>
        </div>
      </div>
    </section>
  );
}
