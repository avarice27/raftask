import { z } from "zod";

const nullableString = z.string().trim().min(1).nullable().optional();
const optionalDate = z.string().datetime().or(z.string().date()).nullable().optional();
const amount = z.union([z.string(), z.number()]).optional();

export const clientCreateSchema = z.object({
  name: z.string().trim().min(1),
  companyName: nullableString,
  contactName: nullableString,
  email: z.string().email().nullable().optional(),
  phone: nullableString,
  address: nullableString,
  country: nullableString,
  status: z.enum(["lead", "active", "paused", "archived"]).default("lead"),
  defaultCurrency: z.string().trim().min(3).max(3).default("USD"),
  taxId: nullableString,
  notes: nullableString
});

export const clientUpdateSchema = clientCreateSchema.partial();

export const projectCreateSchema = z.object({
  clientId: z.string().uuid().nullable().optional(),
  dealId: z.string().uuid().nullable().optional(),
  name: z.string().trim().min(1),
  description: nullableString,
  status: z.enum(["planned", "active", "waiting", "review", "completed", "canceled", "archived"]).default("planned"),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  startDate: optionalDate,
  dueDate: optionalDate,
  budgetAmount: amount,
  currency: z.string().trim().min(3).max(3).default("USD"),
  progressMode: z.enum(["automatic", "manual"]).default("automatic"),
  manualProgress: z.number().int().min(0).max(100).nullable().optional(),
  tags: z.array(z.string().trim().min(1)).default([])
});

export const projectUpdateSchema = projectCreateSchema.partial();

export const taskCreateSchema = z.object({
  projectId: z.string().uuid().nullable().optional(),
  milestoneId: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(1),
  description: nullableString,
  status: z.enum(["backlog", "todo", "in_progress", "blocked", "review", "done", "canceled"]).default("todo"),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: optionalDate,
  estimateMinutes: z.number().int().min(0).nullable().optional(),
  actualMinutes: z.number().int().min(0).nullable().optional(),
  sortOrder: z.number().int().default(0),
  labels: z.array(z.string().trim().min(1)).default([])
});

export const taskUpdateSchema = taskCreateSchema.partial().extend({
  completedAt: optionalDate
});

export const noteCreateSchema = z.object({
  clientId: z.string().uuid().nullable().optional(),
  projectId: z.string().uuid().nullable().optional(),
  taskId: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(1),
  contentJson: z.unknown().default({}),
  contentText: z.string().default(""),
  noteType: z.enum(["global", "client", "project", "task"]).default("global")
});

export const noteUpdateSchema = noteCreateSchema.partial();

export const dealCreateSchema = z.object({
  clientId: z.string().uuid(),
  title: z.string().trim().min(1),
  scope: nullableString,
  status: z.enum(["draft", "sent", "negotiating", "accepted", "rejected", "expired"]).default("draft"),
  currency: z.string().trim().min(3).max(3).default("USD"),
  subtotalAmount: amount,
  discountAmount: amount,
  taxAmount: amount,
  totalAmount: amount,
  paymentTerms: nullableString,
  expectedStartDate: optionalDate,
  expectedDueDate: optionalDate,
  acceptedAt: optionalDate
});

export const dealUpdateSchema = dealCreateSchema.partial();

export const invoiceCreateSchema = z.object({
  clientId: z.string().uuid(),
  projectId: z.string().uuid().nullable().optional(),
  dealId: z.string().uuid().nullable().optional(),
  invoiceNumber: z.string().trim().min(1),
  status: z.enum(["draft", "sent", "viewed", "partially_paid", "paid", "overdue", "void"]).default("draft"),
  issueDate: optionalDate,
  dueDate: optionalDate,
  currency: z.string().trim().min(3).max(3).default("USD"),
  subtotalAmount: amount,
  discountAmount: amount,
  taxAmount: amount,
  totalAmount: amount,
  amountPaid: amount,
  notes: nullableString,
  terms: nullableString,
  pdfFileId: nullableString,
  sentAt: optionalDate,
  paidAt: optionalDate,
  voidedAt: optionalDate
});

export const invoiceUpdateSchema = invoiceCreateSchema.partial();

export const receiptCreateSchema = z.object({
  clientId: z.string().uuid(),
  projectId: z.string().uuid().nullable().optional(),
  invoiceId: z.string().uuid().nullable().optional(),
  incomeEntryId: z.string().uuid().nullable().optional(),
  receiptNumber: z.string().trim().min(1),
  status: z.enum(["draft", "issued", "void"]).default("draft"),
  paymentDate: optionalDate,
  paymentMethod: z.enum(["bank_transfer", "cash", "e_wallet", "paypal", "stripe", "wise", "other"]).default("bank_transfer"),
  referenceNumber: nullableString,
  currency: z.string().trim().min(3).max(3).default("USD"),
  amountPaid: amount,
  notes: nullableString,
  pdfFileId: nullableString
});

export const receiptUpdateSchema = receiptCreateSchema.partial();

export const incomeCreateSchema = z.object({
  clientId: z.string().uuid().nullable().optional(),
  projectId: z.string().uuid().nullable().optional(),
  invoiceId: z.string().uuid().nullable().optional(),
  receiptId: z.string().uuid().nullable().optional(),
  amountGross: amount,
  platformFee: amount,
  taxAmount: amount,
  amountNet: amount,
  currency: z.string().trim().min(3).max(3).default("USD"),
  paymentDate: optionalDate,
  paymentMethod: z.enum(["bank_transfer", "cash", "e_wallet", "paypal", "stripe", "wise", "other"]).default("bank_transfer"),
  category: z.enum(["project_fee", "retainer", "maintenance", "consultation", "bonus", "reimbursement", "other"]).default("project_fee"),
  notes: nullableString
});

export const incomeUpdateSchema = incomeCreateSchema.partial();

export const workspaceSettingsUpdateSchema = z.object({
  freelancerName: z.string().trim().min(1).optional(),
  businessName: nullableString,
  email: z.string().email().nullable().optional(),
  phone: nullableString,
  address: nullableString,
  defaultCurrency: z.string().trim().min(3).max(3).optional(),
  invoicePrefix: z.string().trim().min(1).optional(),
  receiptPrefix: z.string().trim().min(1).optional(),
  nextInvoiceNumber: z.number().int().min(1).optional(),
  nextReceiptNumber: z.number().int().min(1).optional(),
  taxLabel: z.string().trim().min(1).optional(),
  defaultTaxRate: amount,
  logoFileId: nullableString
});
