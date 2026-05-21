import type { NoteItem } from "@/types";
import { NoteList } from "@/components/dashboard/RecentNotes";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function NotesView({ notes, onCreate }: { notes: NoteItem[]; onCreate: () => void }) {
  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Notes" title="Project memory in one place" />
      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <WorkspacePanel title="Recent notes" action="New note" onAction={onCreate}>
          <NoteList notes={notes} />
        </WorkspacePanel>
        <section className="rounded-2xl border border-line bg-white/75 p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-teal">Autosaved 12m ago</p>
              <h3 className="mt-1 text-2xl font-semibold">Northstar kickoff decisions</h3>
            </div>
            <button className="rounded-2xl border border-line px-3 py-2 text-sm text-muted">Template</button>
          </div>
          <div className="space-y-4 rounded-2xl border border-line bg-paper p-4 text-sm leading-7">
            <p className="text-lg font-medium">Homepage direction</p>
            <p>The first screen should make the studio feel editorial, calm, and expensive without adding decorative clutter.</p>
            <ul className="list-disc space-y-2 pl-5 text-muted">
              <li>Use one large project photo with stable contrast.</li>
              <li>Keep services as compact scannable rows.</li>
              <li>Invoice milestone after homepage approval.</li>
            </ul>
            <blockquote className="border-l-2 border-teal pl-4 text-muted">
              Client wants the launch date to remain May 24.
            </blockquote>
          </div>
        </section>
      </div>
    </div>
  );
}
