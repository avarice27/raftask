"use client";

import { type DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { useMemo, useState } from "react";
import { BillingView } from "@/components/billing/BillingView";
import { ClientsView } from "@/components/clients/ClientsView";
import { CreateModal } from "@/components/CreateModal";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { DealsView } from "@/components/deals/DealsView";
import { IncomeView } from "@/components/income/IncomeView";
import { NotesView } from "@/components/notes/NotesView";
import { ProjectsView } from "@/components/projects/ProjectsView";
import { ReportsView } from "@/components/reports/ReportsView";
import { SettingsView } from "@/components/settings/SettingsView";
import { Sidebar } from "@/components/Sidebar";
import { TasksView } from "@/components/tasks/TasksView";
import { Topbar } from "@/components/Topbar";
import {
  initialClients,
  initialDeals,
  initialIncomeRows,
  initialInvoices,
  initialNotes,
  initialProjects,
  initialTasks,
  statusColumns
} from "@/lib/data";
import { createKindForView, cx, formatMoney } from "@/lib/ui-utils";
import type { CreateKind, CurrencyCode, Task, TaskStatus, ViewKey } from "@/types";

export function RafTaskApp() {
  const [activeView, setActiveView] = useState<ViewKey>("dashboard");
  const [tasks, setTasks] = useState(initialTasks);
  const [projectItems, setProjectItems] = useState(initialProjects);
  const [clientItems, setClientItems] = useState(initialClients);
  const [dealItems, setDealItems] = useState(initialDeals);
  const [invoiceItems, setInvoiceItems] = useState(initialInvoices);
  const [noteItems, setNoteItems] = useState(initialNotes);
  const [incomeRows, setIncomeRows] = useState(initialIncomeRows);
  const [createKind, setCreateKind] = useState<CreateKind | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const groupedTasks = useMemo(
    () =>
      statusColumns.reduce(
        (acc, column) => {
          acc[column.key] = tasks.filter((task) => task.status === column.key);
          return acc;
        },
        {} as Record<TaskStatus, Task[]>
      ),
    [tasks]
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const overId = String(over.id);
    const targetColumn =
      statusColumns.find((column) => column.key === overId)?.key ??
      tasks.find((task) => task.id === overId)?.status;

    if (!targetColumn) return;

    setTasks((current) =>
      current.map((task) =>
        task.id === active.id && task.status !== targetColumn
          ? { ...task, status: targetColumn }
          : task
      )
    );
  }

  const activeLabel = {
    dashboard: "Dashboard",
    projects: "Projects",
    tasks: "Tasks",
    clients: "Clients",
    deals: "Deals",
    billing: "Invoices",
    income: "Income",
    notes: "Notes",
    reports: "Reports",
    settings: "Settings"
  }[activeView];

  function openCreate(kind = createKindForView(activeView)) {
    setCreateKind(kind);
  }

  function handleCreate(formData: FormData) {
    if (!createKind) return;

    const name = String(formData.get("name") || "").trim();
    const client = String(formData.get("client") || "Internal").trim();
    const due = String(formData.get("due") || "No due date").trim();
    const currency = String(formData.get("currency") || "USD") as CurrencyCode;
    const amount = formatMoney(String(formData.get("amount") || "0"), currency);
    const note = String(formData.get("note") || "").trim();

    if (!name) return;

    if (createKind === "task") {
      setTasks((current) => [
        {
          id: `task-${Date.now()}`,
          title: name,
          project: String(formData.get("project") || projectItems[0]?.name || "Inbox"),
          client,
          status: "todo",
          priority: "Medium",
          due,
          estimate: "1h",
          labels: ["New"],
          checklist: "0/1"
        },
        ...current
      ]);
      setActiveView("tasks");
    }

    if (createKind === "project") {
      setProjectItems((current) => [
        { name, client, status: "Active", due, budget: amount, progress: 0, income: "$0 paid", next: note || "Set first milestone" },
        ...current
      ]);
      setActiveView("projects");
    }

    if (createKind === "client") {
      setClientItems((current) => [
        { name, contact: String(formData.get("contact") || "Primary contact"), status: "Lead", open: 0, value: amount },
        ...current
      ]);
      setActiveView("clients");
    }

    if (createKind === "deal") {
      setDealItems((current) => [
        { title: name, client, status: "Draft", total: amount, terms: String(formData.get("terms") || "50/50"), age: "now" },
        ...current
      ]);
      setActiveView("deals");
    }

    if (createKind === "invoice") {
      setInvoiceItems((current) => [
        { number: `RFT-INV-2026-${String(current.length + 8).padStart(4, "0")}`, client, status: "Draft", due, total: amount },
        ...current
      ]);
      setActiveView("billing");
    }

    if (createKind === "income") {
      setIncomeRows((current) => [
        { date: due === "No due date" ? "Today" : due, client, project: String(formData.get("project") || "Unassigned"), method: String(formData.get("method") || "Bank"), gross: amount, net: amount },
        ...current
      ]);
      setActiveView("income");
    }

    if (createKind === "note") {
      setNoteItems((current) => [
        { title: name, source: client === "Internal" ? "Global note" : `${client} note`, updated: "Just now", lines: [note || "New note"] },
        ...current
      ]);
      setActiveView("notes");
    }

    setCreateKind(null);
  }

  return (
    <main className={cx("min-h-screen overflow-hidden text-ink transition-colors duration-300", isDark && "theme-dark dark")}>
      <div className="flex min-h-screen">
        <Sidebar activeView={activeView} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onSelect={(view) => { setActiveView(view); setSidebarOpen(false); }} />
        <section className="flex min-w-0 flex-1 flex-col">
          <Topbar activeLabel={activeLabel} isDark={isDark} onMenu={() => setSidebarOpen(true)} onToggleTheme={() => setIsDark((value) => !value)} onCreate={() => openCreate()} />
          <div className="thin-scrollbar flex-1 overflow-y-auto px-4 py-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1500px]">
              {activeView === "dashboard" && <DashboardView tasks={tasks} projects={projectItems} invoices={invoiceItems} notes={noteItems} onCreate={openCreate} />}
              {activeView === "projects" && <ProjectsView projects={projectItems} onCreate={() => openCreate("project")} />}
              {activeView === "tasks" && <TasksView groupedTasks={groupedTasks} onDragEnd={handleDragEnd} onCreate={() => openCreate("task")} sensors={sensors} />}
              {activeView === "clients" && <ClientsView clients={clientItems} onCreate={() => openCreate("client")} />}
              {activeView === "deals" && <DealsView deals={dealItems} onCreate={() => openCreate("deal")} />}
              {activeView === "billing" && <BillingView invoices={invoiceItems} onCreate={() => openCreate("invoice")} />}
              {activeView === "income" && <IncomeView rows={incomeRows} onCreate={() => openCreate("income")} />}
              {activeView === "notes" && <NotesView notes={noteItems} onCreate={() => openCreate("note")} />}
              {activeView === "reports" && <ReportsView clients={clientItems} incomeRows={incomeRows} />}
              {activeView === "settings" && <SettingsView />}
            </div>
          </div>
        </section>
      </div>
      <CreateModal kind={createKind} clients={clientItems} projects={projectItems} onClose={() => setCreateKind(null)} onSubmit={handleCreate} />
    </main>
  );
}
