import type { IncomeRow } from "@/types";
import { IncomeStats } from "@/components/dashboard/DashboardStats";
import { DataTable } from "@/components/ui/DataTable";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function IncomeView({ rows, onCreate }: { rows: IncomeRow[]; onCreate: () => void }) {
  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Income" title="Payments, fees, and net earnings" action={<button className="rounded-2xl bg-ink px-3 py-2 text-sm font-medium text-paper" onClick={onCreate}>Add income</button>} />
      <IncomeStats />
      <WorkspacePanel title="Income ledger" action="Export CSV">
        <div className="overflow-hidden rounded-2xl border border-line">
          <DataTable
            headers={["Date", "Client", "Project", "Method", "Gross", "Net"]}
            rows={rows.map((row) => [row.date, row.client, row.project, row.method, row.gross, row.net])}
          />
        </div>
      </WorkspacePanel>
    </div>
  );
}
