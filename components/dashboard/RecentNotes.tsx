import type { NoteItem } from "@/types";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function NoteList({ notes }: { notes: NoteItem[] }) {
  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <button key={note.title} className="w-full rounded-2xl border border-line bg-paper p-3 text-left transition hover:border-teal/45">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">{note.title}</p>
            <span className="text-xs text-muted">{note.updated}</span>
          </div>
          <p className="mt-1 text-xs text-muted">{note.source}</p>
          <p className="mt-3 text-sm text-muted">{note.lines.join(" / ")}</p>
        </button>
      ))}
    </div>
  );
}

export function RecentNotes({ notes, onCreate }: { notes: NoteItem[]; onCreate: () => void }) {
  return (
    <WorkspacePanel title="Recent notes" action="New note" onAction={onCreate}>
      <NoteList notes={notes} />
    </WorkspacePanel>
  );
}
