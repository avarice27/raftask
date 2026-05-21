"use client";

import {
  closestCorners,
  DndContext,
  type DragEndEvent,
  type SensorDescriptor,
  type SensorOptions,
  useDroppable
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Filter, MoreHorizontal, Plus } from "lucide-react";
import { statusColumns } from "@/lib/data";
import { cx } from "@/lib/ui-utils";
import type { Task, TaskStatus } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TasksView({
  groupedTasks,
  onDragEnd,
  onCreate,
  sensors
}: {
  groupedTasks: Record<TaskStatus, Task[]>;
  onDragEnd: (event: DragEndEvent) => void;
  onCreate: () => void;
  sensors: SensorDescriptor<SensorOptions>[];
}) {
  return (
    <div className="space-y-5">
      <SectionHeader
        eyebrow="Kanban"
        title="Move work from scope to shipped"
        action={
          <div className="flex gap-2">
            <button className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2 text-sm text-muted">
              <Filter size={15} />
              Filter
            </button>
            <button className="flex items-center gap-2 rounded-2xl bg-ink px-3 py-2 text-sm font-medium text-paper" onClick={onCreate}>
              <Plus size={15} />
              Task
            </button>
          </div>
        }
      />

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={onDragEnd}>
        <div className="thin-scrollbar grid auto-cols-[minmax(260px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-3 xl:grid-flow-row xl:grid-cols-6 xl:overflow-visible">
          {statusColumns.map((column) => (
            <KanbanColumn key={column.key} column={column} tasks={groupedTasks[column.key]} />
          ))}
        </div>
      </DndContext>
    </div>
  );
}

function KanbanColumn({
  column,
  tasks
}: {
  column: (typeof statusColumns)[number];
  tasks: Task[];
}) {
  const { setNodeRef } = useDroppable({ id: column.key });

  return (
    <section ref={setNodeRef} className="min-h-[480px] rounded-2xl border border-line bg-white/60 p-3 shadow-soft">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">{column.label}</h3>
          <p className="text-xs text-muted">{column.hint}</p>
        </div>
        <span className="rounded-full bg-ink/7 px-2 py-1 text-xs text-muted">{tasks.length}</span>
      </div>
      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>
    </section>
  );
}

function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id
  });

  return (
    <article
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cx(
        "rounded-2xl border border-line bg-paper p-3 shadow-soft transition hover:border-teal/40",
        isDragging && "opacity-60"
      )}
      {...attributes}
      {...listeners}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-5">{task.title}</p>
        <MoreHorizontal size={16} className="shrink-0 text-muted" />
      </div>
      <p className="text-xs text-muted">{task.project}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {task.labels.map((label) => (
          <span key={label} className="rounded bg-white px-2 py-1 text-[11px] text-muted">
            {label}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted">
        <span>{task.due}</span>
        <span>{task.checklist}</span>
      </div>
    </article>
  );
}
