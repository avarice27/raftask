"use client";

import { X } from "lucide-react";
import type { ClientItem, CreateKind, ProjectItem } from "@/types";

export function CreateModal({
  kind,
  clients,
  projects,
  onClose,
  onSubmit
}: {
  kind: CreateKind | null;
  clients: ClientItem[];
  projects: ProjectItem[];
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}) {
  if (!kind) return null;

  const title = {
    task: "Create task",
    project: "Create project",
    client: "Create client",
    deal: "Create deal",
    invoice: "Create invoice",
    income: "Add income",
    note: "Create note"
  }[kind];

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <form
        className="w-full max-w-lg rounded-[28px] border border-line bg-paper p-5 shadow-dark"
        action={(formData) => onSubmit(formData)}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-teal">Quick capture</p>
            <h2 className="mt-1 text-2xl font-semibold">{title}</h2>
          </div>
          <button type="button" aria-label="Close modal" className="grid h-10 w-10 place-items-center rounded-2xl border border-line bg-white/70 text-muted" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-3">
          <label className="block">
            <span className="mb-1 block text-sm text-muted">{kind === "client" ? "Client name" : kind === "income" ? "Income label" : "Title"}</span>
            <input name="name" required className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm" placeholder={title} />
          </label>

          {kind !== "client" && (
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Client</span>
              <select name="client" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm">
                {clients.map((client) => (
                  <option key={client.name} value={client.name}>
                    {client.name}
                  </option>
                ))}
                <option value="Internal">Internal</option>
              </select>
            </label>
          )}

          {(kind === "task" || kind === "income") && (
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Project</span>
              <select name="project" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm">
                {projects.map((project) => (
                  <option key={project.name} value={project.name}>
                    {project.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          {kind === "client" && (
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Contact</span>
              <input name="contact" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm" placeholder="Primary contact" />
            </label>
          )}

          {(kind === "project" || kind === "deal" || kind === "invoice" || kind === "income" || kind === "client") && (
            <div className="grid gap-2 sm:grid-cols-[1fr_150px]">
              <label className="block">
                <span className="mb-1 block text-sm text-muted">Amount</span>
                <input name="amount" inputMode="decimal" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm" placeholder="2400" />
              </label>
              <fieldset>
                <legend className="mb-1 block text-sm text-muted">Currency</legend>
                <div className="grid h-11 grid-cols-2 rounded-2xl border border-line bg-white/70 p-1">
                  <label className="grid cursor-pointer place-items-center rounded-xl text-sm text-muted has-[:checked]:bg-teal has-[:checked]:text-white">
                    <input className="sr-only" type="radio" name="currency" value="USD" defaultChecked />
                    USD
                  </label>
                  <label className="grid cursor-pointer place-items-center rounded-xl text-sm text-muted has-[:checked]:bg-teal has-[:checked]:text-white">
                    <input className="sr-only" type="radio" name="currency" value="IDR" />
                    IDR
                  </label>
                </div>
              </fieldset>
            </div>
          )}

          {(kind === "task" || kind === "project" || kind === "invoice" || kind === "income") && (
            <label className="block">
              <span className="mb-1 block text-sm text-muted">{kind === "income" ? "Date" : "Due"}</span>
              <input name="due" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm" placeholder="May 24" />
            </label>
          )}

          {kind === "deal" && (
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Terms</span>
              <input name="terms" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm" placeholder="50/50" />
            </label>
          )}

          {kind === "income" && (
            <label className="block">
              <span className="mb-1 block text-sm text-muted">Method</span>
              <input name="method" className="h-11 w-full rounded-2xl border border-line bg-white/70 px-3 text-sm" placeholder="Bank" />
            </label>
          )}

          <label className="block">
            <span className="mb-1 block text-sm text-muted">Note</span>
            <textarea name="note" className="min-h-24 w-full rounded-2xl border border-line bg-white/70 px-3 py-2 text-sm" placeholder="Context, scope, next action" />
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="rounded-2xl border border-line bg-white/70 px-4 py-2 text-sm text-muted" onClick={onClose}>
            Cancel
          </button>
          <button className="rounded-2xl bg-teal px-4 py-2 text-sm font-medium text-white">
            Create
          </button>
        </div>
      </form>
    </div>
  );
}
