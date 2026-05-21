import type { ProjectItem } from "@/types";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";
import { StatusPill } from "@/components/ui/StatusPill";

export function ProjectRow({ project }: { project: ProjectItem }) {
  return (
    <div className="grid gap-3 border-b border-line pb-4 last:border-0 last:pb-0 md:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-medium">{project.name}</p>
          <StatusPill status={project.status} />
        </div>
        <p className="mt-1 text-sm text-muted">{project.client} / {project.next}</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink/8">
          <div className="h-full rounded-full bg-teal" style={{ width: `${project.progress}%` }} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 text-sm md:text-right">
        <div>
          <p className="text-muted">Due</p>
          <p className="font-medium">{project.due}</p>
        </div>
        <div>
          <p className="text-muted">Budget</p>
          <p className="font-medium">{project.budget}</p>
        </div>
        <div>
          <p className="text-muted">Progress</p>
          <p className="font-medium">{project.progress}%</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectProgress({ projects }: { projects: ProjectItem[] }) {
  return (
    <WorkspacePanel title="Project progress" action="View projects">
      <div className="space-y-4">
        {projects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </div>
    </WorkspacePanel>
  );
}
