import type { Task } from "@/types";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";
import { StatusPill } from "@/components/ui/StatusPill";

export function CompactTask({ task }: { task: Task }) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-3 shadow-soft">
      <div className="mb-2 flex items-center justify-between">
        <StatusPill status={task.priority} />
        <span className="text-xs text-muted">{task.due}</span>
      </div>
      <p className="text-sm font-medium">{task.title}</p>
      <p className="mt-1 text-xs text-muted">{task.client}</p>
    </div>
  );
}

export function DueWork({ tasks }: { tasks: Task[] }) {
  return (
    <WorkspacePanel title="Due work" action="Open board">
      <div className="grid gap-3 md:grid-cols-2">
        {tasks.slice(0, 4).map((task) => (
          <CompactTask key={task.id} task={task} />
        ))}
      </div>
    </WorkspacePanel>
  );
}
