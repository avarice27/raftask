import type { CreateKind, InvoiceItem, NoteItem, ProjectItem, Task } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BillingQueue } from "./BillingQueue";
import { DashboardStats } from "./DashboardStats";
import { DueWork } from "./DueWork";
import { ProjectProgress } from "./ProjectProgress";
import { RecentNotes } from "./RecentNotes";

export function DashboardView({
  tasks,
  projects,
  invoices,
  notes,
  onCreate
}: {
  tasks: Task[];
  projects: ProjectItem[];
  invoices: InvoiceItem[];
  notes: NoteItem[];
  onCreate: (kind: CreateKind) => void;
}) {
  const dueToday = tasks.filter((task) => task.due === "Today").length;
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Today"
        title="Active work, billing, and cashflow"
        action={
          <div className="flex gap-2">
            <button className="rounded-2xl border border-line bg-white px-3 py-2 text-sm text-muted transition hover:text-ink">
              Export
            </button>
            <button className="rounded-2xl bg-teal px-3 py-2 text-sm font-medium text-white" onClick={() => onCreate("deal")}>
              New deal
            </button>
          </div>
        }
      />

      <DashboardStats dueToday={dueToday} />

      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <ProjectProgress projects={projects} />
        <BillingQueue invoices={invoices} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.75fr_1.25fr]">
        <RecentNotes notes={notes} onCreate={() => onCreate("note")} />
        <DueWork tasks={tasks} />
      </div>
    </div>
  );
}
