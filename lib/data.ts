import type { ClientItem, DealItem, IncomeRow, InvoiceItem, NoteItem, ProjectItem, Task, TaskStatus } from "@/types";

export const statusColumns: Array<{ key: TaskStatus; label: string; hint: string }> = [
  { key: "backlog", label: "Backlog", hint: "Scoped" },
  { key: "todo", label: "Todo", hint: "Ready" },
  { key: "in_progress", label: "In progress", hint: "Today" },
  { key: "blocked", label: "Blocked", hint: "Needs input" },
  { key: "review", label: "Review", hint: "Client check" },
  { key: "done", label: "Done", hint: "Shipped" }
];

export const initialTasks: Task[] = [
  { id: "task-1", title: "Finalize landing page direction", project: "Northstar Studio Website", client: "Northstar Studio", status: "in_progress", priority: "High", due: "Today", estimate: "3h", labels: ["Design", "Hero"], checklist: "3/5" },
  { id: "task-2", title: "Create invoice from accepted scope", project: "LedgerLite Dashboard", client: "LedgerLite", status: "todo", priority: "High", due: "May 13", estimate: "45m", labels: ["Billing"], checklist: "1/3" },
  { id: "task-3", title: "Map reporting empty states", project: "Rumi Analytics MVP", client: "Rumi Labs", status: "backlog", priority: "Medium", due: "May 17", estimate: "2h", labels: ["UX", "Reports"], checklist: "0/4" },
  { id: "task-4", title: "Wait for brand assets", project: "Northstar Studio Website", client: "Northstar Studio", status: "blocked", priority: "Medium", due: "May 14", estimate: "15m", labels: ["Client"], checklist: "0/1" },
  { id: "task-5", title: "Review invoice PDF layout", project: "RafTask", client: "Internal", status: "review", priority: "Low", due: "May 15", estimate: "1h", labels: ["PDF"], checklist: "2/2" },
  { id: "task-6", title: "Publish client handoff notes", project: "Portfolio Refresh", client: "Mira Co.", status: "done", priority: "Low", due: "May 10", estimate: "30m", labels: ["Notes"], checklist: "4/4" }
];

export const initialProjects: ProjectItem[] = [
  { name: "Northstar Studio Website", client: "Northstar Studio", status: "Active", due: "May 24", budget: "$2,400", progress: 64, income: "$1,200 paid", next: "Hero revision" },
  { name: "LedgerLite Dashboard", client: "LedgerLite", status: "Waiting", due: "May 29", budget: "$1,850", progress: 38, income: "$925 unpaid", next: "Deposit invoice" },
  { name: "Rumi Analytics MVP", client: "Rumi Labs", status: "Planned", due: "Jun 12", budget: "$3,600", progress: 12, income: "$0 paid", next: "Scope approval" }
];

export const initialClients: ClientItem[] = [
  { name: "Northstar Studio", contact: "Anya Putri", status: "Active", open: 2, value: "$3,900" },
  { name: "LedgerLite", contact: "Marco Lim", status: "Active", open: 1, value: "$1,850" },
  { name: "Rumi Labs", contact: "Dina Arkan", status: "Lead", open: 1, value: "$3,600" },
  { name: "Mira Co.", contact: "Mira Santoso", status: "Archived", open: 0, value: "$1,150" }
];

export const initialDeals: DealItem[] = [
  { title: "Analytics MVP sprint", client: "Rumi Labs", status: "Negotiating", total: "$3,600", terms: "40/60", age: "2d" },
  { title: "Dashboard UX pass", client: "LedgerLite", status: "Accepted", total: "$1,850", terms: "50/50", age: "5d" },
  { title: "Studio website refresh", client: "Northstar Studio", status: "Accepted", total: "$2,400", terms: "50/50", age: "9d" }
];

export const initialInvoices: InvoiceItem[] = [
  { number: "RFT-INV-2026-0007", client: "LedgerLite", status: "Sent", due: "May 18", total: "$925" },
  { number: "RFT-INV-2026-0006", client: "Northstar Studio", status: "Paid", due: "May 09", total: "$1,200" },
  { number: "RFT-RCP-2026-0004", client: "Mira Co.", status: "Issued", due: "May 02", total: "$1,150" }
];

export const initialNotes: NoteItem[] = [
  { title: "Northstar kickoff decisions", source: "Project note", updated: "12m ago", lines: ["Use editorial photography", "Keep CMS handoff simple"] },
  { title: "Invoice terms template", source: "Billing note", updated: "Yesterday", lines: ["50% deposit", "Remaining payment before final files"] },
  { title: "RafTask build ideas", source: "Internal", updated: "May 10", lines: ["Command menu", "Client portal after MVP"] }
];

export const initialIncomeRows: IncomeRow[] = [
  { date: "May 09", client: "Northstar Studio", project: "Website refresh", method: "Bank", gross: "$1,200", net: "$1,200" },
  { date: "May 02", client: "Mira Co.", project: "Portfolio Refresh", method: "Wise", gross: "$1,150", net: "$1,062" },
  { date: "Apr 26", client: "ByteFoundry", project: "Consulting", method: "Bank", gross: "$600", net: "$600" }
];
