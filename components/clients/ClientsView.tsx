import type { ClientItem } from "@/types";
import { DataTable } from "@/components/ui/DataTable";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function ClientsView({ clients, onCreate }: { clients: ClientItem[]; onCreate: () => void }) {
  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Clients" title="Every relationship and its revenue" />
      <WorkspacePanel title="Client directory" action="Add client" onAction={onCreate}>
        <div className="overflow-hidden rounded-2xl border border-line">
          <DataTable
            headers={["Client", "Contact", "Status", "Open projects", "Lifetime value"]}
            rows={clients.map((client) => [
              client.name,
              client.contact,
              <StatusPill key={client.status} status={client.status} />,
              client.open,
              client.value
            ])}
          />
        </div>
      </WorkspacePanel>
    </div>
  );
}
