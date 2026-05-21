import type { ProjectItem } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";
import { SmallDatum } from "@/components/ui/SmallDatum";
import { ProjectRow } from "@/components/dashboard/ProjectProgress";

export function ProjectsView({ projects, onCreate }: { projects: ProjectItem[]; onCreate: () => void }) {
  return (
    <div className="space-y-5">
      <SectionHeader
        eyebrow="Projects"
        title="Client work from deal to delivery"
        action={<button className="rounded-2xl bg-ink px-3 py-2 text-sm font-medium text-paper" onClick={onCreate}>New project</button>}
      />
      <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
        <WorkspacePanel title="Portfolio">
          <div className="space-y-4">
            {projects.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </div>
        </WorkspacePanel>
        <WorkspacePanel title="Selected project">
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-teal">Northstar Studio</p>
              <h3 className="mt-1 text-xl font-semibold">Website refresh</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Scope, notes, billing, files, and task progress stay connected to the client record.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <SmallDatum label="Budget" value="$2,400" />
              <SmallDatum label="Paid" value="$1,200" />
              <SmallDatum label="Tasks done" value="7 / 11" />
              <SmallDatum label="Due" value="May 24" />
            </div>
            <div className="rounded-2xl border border-line bg-paper p-3 shadow-soft">
              <p className="text-sm font-medium">Next milestone</p>
              <p className="mt-1 text-sm text-muted">Client review of homepage and pricing section.</p>
            </div>
          </div>
        </WorkspacePanel>
      </div>
    </div>
  );
}
