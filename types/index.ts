export type ViewKey =
  | "dashboard"
  | "projects"
  | "tasks"
  | "clients"
  | "deals"
  | "billing"
  | "income"
  | "notes"
  | "reports"
  | "settings";

export type TaskStatus = "backlog" | "todo" | "in_progress" | "blocked" | "review" | "done";

export type Task = {
  id: string;
  title: string;
  project: string;
  client: string;
  status: TaskStatus;
  priority: "High" | "Medium" | "Low";
  due: string;
  estimate: string;
  labels: string[];
  checklist: string;
};

export type ProjectItem = {
  name: string;
  client: string;
  status: string;
  due: string;
  budget: string;
  progress: number;
  income: string;
  next: string;
};

export type ClientItem = {
  name: string;
  contact: string;
  status: string;
  open: number;
  value: string;
};

export type DealItem = {
  title: string;
  client: string;
  status: string;
  total: string;
  terms: string;
  age: string;
};

export type InvoiceItem = {
  number: string;
  client: string;
  status: string;
  due: string;
  total: string;
};

export type NoteItem = {
  title: string;
  source: string;
  updated: string;
  lines: string[];
};

export type IncomeRow = {
  date: string;
  client: string;
  project: string;
  method: string;
  gross: string;
  net: string;
};

export type CreateKind = "task" | "project" | "client" | "deal" | "invoice" | "income" | "note";

export type CurrencyCode = "USD" | "IDR";
