import type { ReactNode } from "react";

export function WorkspacePanel({
  title,
  action,
  onAction,
  children
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white/70 p-4 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold tracking-tight">{title}</h3>
        {action && <button className="text-sm text-teal hover:underline" onClick={onAction}>{action}</button>}
      </div>
      {children}
    </section>
  );
}
