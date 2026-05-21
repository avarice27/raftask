import { relations, sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
};

const owner = {
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" })
};

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull(),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull()
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" })
  },
  (table) => ({
    userIdx: index("session_user_id_idx").on(table.userId)
  })
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull()
  },
  (table) => ({
    userIdx: index("account_user_id_idx").on(table.userId)
  })
);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true })
});

export const clientStatusEnum = pgEnum("client_status", ["lead", "active", "paused", "archived"]);
export const projectStatusEnum = pgEnum("project_status", [
  "planned",
  "active",
  "waiting",
  "review",
  "completed",
  "canceled",
  "archived"
]);
export const priorityEnum = pgEnum("priority", ["low", "medium", "high"]);
export const taskStatusEnum = pgEnum("task_status", [
  "backlog",
  "todo",
  "in_progress",
  "blocked",
  "review",
  "done",
  "canceled"
]);
export const dealStatusEnum = pgEnum("deal_status", [
  "draft",
  "sent",
  "negotiating",
  "accepted",
  "rejected",
  "expired"
]);
export const invoiceStatusEnum = pgEnum("invoice_status", [
  "draft",
  "sent",
  "viewed",
  "partially_paid",
  "paid",
  "overdue",
  "void"
]);
export const receiptStatusEnum = pgEnum("receipt_status", ["draft", "issued", "void"]);
export const paymentMethodEnum = pgEnum("payment_method", [
  "bank_transfer",
  "cash",
  "e_wallet",
  "paypal",
  "stripe",
  "wise",
  "other"
]);
export const incomeCategoryEnum = pgEnum("income_category", [
  "project_fee",
  "retainer",
  "maintenance",
  "consultation",
  "bonus",
  "reimbursement",
  "other"
]);
export const noteTypeEnum = pgEnum("note_type", ["global", "client", "project", "task"]);
export const progressModeEnum = pgEnum("progress_mode", ["automatic", "manual"]);

export const workspaceSettings = pgTable(
  "workspace_settings",
  {
    id: text("id").primaryKey(),
    ...owner,
    freelancerName: text("freelancer_name").notNull(),
    businessName: text("business_name"),
    email: text("email"),
    phone: text("phone"),
    address: text("address"),
    defaultCurrency: text("default_currency").notNull().default("USD"),
    invoicePrefix: text("invoice_prefix").notNull().default("RFT-INV"),
    receiptPrefix: text("receipt_prefix").notNull().default("RFT-RCP"),
    nextInvoiceNumber: integer("next_invoice_number").notNull().default(1),
    nextReceiptNumber: integer("next_receipt_number").notNull().default(1),
    taxLabel: text("tax_label").notNull().default("Tax"),
    defaultTaxRate: numeric("default_tax_rate", { precision: 5, scale: 2 }).notNull().default("0"),
    logoFileId: text("logo_file_id"),
    ...timestamps
  },
  (table) => ({
    userIdx: uniqueIndex("workspace_settings_user_id_idx").on(table.userId)
  })
);

export const clients = pgTable(
  "clients",
  {
    id: text("id").primaryKey(),
    ...owner,
    name: text("name").notNull(),
    companyName: text("company_name"),
    contactName: text("contact_name"),
    email: text("email"),
    phone: text("phone"),
    address: text("address"),
    country: text("country"),
    status: clientStatusEnum("status").notNull().default("lead"),
    defaultCurrency: text("default_currency").notNull().default("USD"),
    taxId: text("tax_id"),
    notes: text("notes"),
    ...timestamps,
    archivedAt: timestamp("archived_at", { withTimezone: true })
  },
  (table) => ({
    userIdx: index("clients_user_id_idx").on(table.userId),
    statusIdx: index("clients_status_idx").on(table.status)
  })
);

export const projects = pgTable(
  "projects",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id").references(() => clients.id, { onDelete: "set null" }),
    dealId: text("deal_id"),
    name: text("name").notNull(),
    description: text("description"),
    status: projectStatusEnum("status").notNull().default("planned"),
    priority: priorityEnum("priority").notNull().default("medium"),
    startDate: timestamp("start_date", { withTimezone: true }),
    dueDate: timestamp("due_date", { withTimezone: true }),
    budgetAmount: numeric("budget_amount", { precision: 12, scale: 2 }),
    currency: text("currency").notNull().default("USD"),
    progressMode: progressModeEnum("progress_mode").notNull().default("automatic"),
    manualProgress: integer("manual_progress"),
    tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
    ...timestamps,
    archivedAt: timestamp("archived_at", { withTimezone: true })
  },
  (table) => ({
    userIdx: index("projects_user_id_idx").on(table.userId),
    clientIdx: index("projects_client_id_idx").on(table.clientId),
    statusIdx: index("projects_status_idx").on(table.status)
  })
);

export const milestones = pgTable(
  "milestones",
  {
    id: text("id").primaryKey(),
    ...owner,
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    status: projectStatusEnum("status").notNull().default("planned"),
    dueDate: timestamp("due_date", { withTimezone: true }),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps
  },
  (table) => ({
    projectIdx: index("milestones_project_id_idx").on(table.projectId),
    userIdx: index("milestones_user_id_idx").on(table.userId)
  })
);

export const tasks = pgTable(
  "tasks",
  {
    id: text("id").primaryKey(),
    ...owner,
    projectId: text("project_id").references(() => projects.id, { onDelete: "cascade" }),
    milestoneId: text("milestone_id").references(() => milestones.id, { onDelete: "set null" }),
    title: text("title").notNull(),
    description: text("description"),
    status: taskStatusEnum("status").notNull().default("todo"),
    priority: priorityEnum("priority").notNull().default("medium"),
    dueDate: timestamp("due_date", { withTimezone: true }),
    estimateMinutes: integer("estimate_minutes"),
    actualMinutes: integer("actual_minutes"),
    sortOrder: integer("sort_order").notNull().default(0),
    labels: text("labels").array().notNull().default(sql`'{}'::text[]`),
    ...timestamps,
    completedAt: timestamp("completed_at", { withTimezone: true }),
    archivedAt: timestamp("archived_at", { withTimezone: true })
  },
  (table) => ({
    userIdx: index("tasks_user_id_idx").on(table.userId),
    projectIdx: index("tasks_project_id_idx").on(table.projectId),
    statusIdx: index("tasks_status_idx").on(table.status)
  })
);

export const taskChecklistItems = pgTable(
  "task_checklist_items",
  {
    id: text("id").primaryKey(),
    taskId: text("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    isDone: boolean("is_done").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps
  },
  (table) => ({
    taskIdx: index("task_checklist_items_task_id_idx").on(table.taskId)
  })
);

export const notes = pgTable(
  "notes",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id").references(() => clients.id, { onDelete: "cascade" }),
    projectId: text("project_id").references(() => projects.id, { onDelete: "cascade" }),
    taskId: text("task_id").references(() => tasks.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    contentJson: jsonb("content_json").notNull().default(sql`'{}'::jsonb`),
    contentText: text("content_text").notNull().default(""),
    noteType: noteTypeEnum("note_type").notNull().default("global"),
    ...timestamps
  },
  (table) => ({
    userIdx: index("notes_user_id_idx").on(table.userId),
    projectIdx: index("notes_project_id_idx").on(table.projectId)
  })
);

export const deals = pgTable(
  "deals",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id")
      .notNull()
      .references(() => clients.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    scope: text("scope"),
    status: dealStatusEnum("status").notNull().default("draft"),
    currency: text("currency").notNull().default("USD"),
    subtotalAmount: numeric("subtotal_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    discountAmount: numeric("discount_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    taxAmount: numeric("tax_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    totalAmount: numeric("total_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    paymentTerms: text("payment_terms"),
    expectedStartDate: timestamp("expected_start_date", { withTimezone: true }),
    expectedDueDate: timestamp("expected_due_date", { withTimezone: true }),
    acceptedAt: timestamp("accepted_at", { withTimezone: true }),
    ...timestamps
  },
  (table) => ({
    userIdx: index("deals_user_id_idx").on(table.userId),
    clientIdx: index("deals_client_id_idx").on(table.clientId),
    statusIdx: index("deals_status_idx").on(table.status)
  })
);

export const dealLineItems = pgTable(
  "deal_line_items",
  {
    id: text("id").primaryKey(),
    dealId: text("deal_id")
      .notNull()
      .references(() => deals.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    quantity: numeric("quantity", { precision: 10, scale: 2 }).notNull().default("1"),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull().default("0"),
    discountAmount: numeric("discount_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    taxRate: numeric("tax_rate", { precision: 5, scale: 2 }).notNull().default("0"),
    sortOrder: integer("sort_order").notNull().default(0)
  },
  (table) => ({
    dealIdx: index("deal_line_items_deal_id_idx").on(table.dealId)
  })
);

export const invoices = pgTable(
  "invoices",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id")
      .notNull()
      .references(() => clients.id, { onDelete: "cascade" }),
    projectId: text("project_id").references(() => projects.id, { onDelete: "set null" }),
    dealId: text("deal_id").references(() => deals.id, { onDelete: "set null" }),
    invoiceNumber: text("invoice_number").notNull(),
    status: invoiceStatusEnum("status").notNull().default("draft"),
    issueDate: timestamp("issue_date", { withTimezone: true }).notNull().defaultNow(),
    dueDate: timestamp("due_date", { withTimezone: true }),
    currency: text("currency").notNull().default("USD"),
    subtotalAmount: numeric("subtotal_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    discountAmount: numeric("discount_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    taxAmount: numeric("tax_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    totalAmount: numeric("total_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    amountPaid: numeric("amount_paid", { precision: 12, scale: 2 }).notNull().default("0"),
    notes: text("notes"),
    terms: text("terms"),
    pdfFileId: text("pdf_file_id"),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    voidedAt: timestamp("voided_at", { withTimezone: true }),
    ...timestamps
  },
  (table) => ({
    userIdx: index("invoices_user_id_idx").on(table.userId),
    clientIdx: index("invoices_client_id_idx").on(table.clientId),
    numberIdx: uniqueIndex("invoices_user_number_idx").on(table.userId, table.invoiceNumber)
  })
);

export const invoiceLineItems = pgTable(
  "invoice_line_items",
  {
    id: text("id").primaryKey(),
    invoiceId: text("invoice_id")
      .notNull()
      .references(() => invoices.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    quantity: numeric("quantity", { precision: 10, scale: 2 }).notNull().default("1"),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull().default("0"),
    discountAmount: numeric("discount_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    taxRate: numeric("tax_rate", { precision: 5, scale: 2 }).notNull().default("0"),
    sortOrder: integer("sort_order").notNull().default(0)
  },
  (table) => ({
    invoiceIdx: index("invoice_line_items_invoice_id_idx").on(table.invoiceId)
  })
);

export const receipts = pgTable(
  "receipts",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id")
      .notNull()
      .references(() => clients.id, { onDelete: "cascade" }),
    projectId: text("project_id").references(() => projects.id, { onDelete: "set null" }),
    invoiceId: text("invoice_id").references(() => invoices.id, { onDelete: "set null" }),
    incomeEntryId: text("income_entry_id"),
    receiptNumber: text("receipt_number").notNull(),
    status: receiptStatusEnum("status").notNull().default("draft"),
    paymentDate: timestamp("payment_date", { withTimezone: true }).notNull().defaultNow(),
    paymentMethod: paymentMethodEnum("payment_method").notNull().default("bank_transfer"),
    referenceNumber: text("reference_number"),
    currency: text("currency").notNull().default("USD"),
    amountPaid: numeric("amount_paid", { precision: 12, scale: 2 }).notNull().default("0"),
    notes: text("notes"),
    pdfFileId: text("pdf_file_id"),
    ...timestamps
  },
  (table) => ({
    userIdx: index("receipts_user_id_idx").on(table.userId),
    numberIdx: uniqueIndex("receipts_user_number_idx").on(table.userId, table.receiptNumber)
  })
);

export const incomeEntries = pgTable(
  "income_entries",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id").references(() => clients.id, { onDelete: "set null" }),
    projectId: text("project_id").references(() => projects.id, { onDelete: "set null" }),
    invoiceId: text("invoice_id").references(() => invoices.id, { onDelete: "set null" }),
    receiptId: text("receipt_id").references(() => receipts.id, { onDelete: "set null" }),
    amountGross: numeric("amount_gross", { precision: 12, scale: 2 }).notNull().default("0"),
    platformFee: numeric("platform_fee", { precision: 12, scale: 2 }).notNull().default("0"),
    taxAmount: numeric("tax_amount", { precision: 12, scale: 2 }).notNull().default("0"),
    amountNet: numeric("amount_net", { precision: 12, scale: 2 }).notNull().default("0"),
    currency: text("currency").notNull().default("USD"),
    paymentDate: timestamp("payment_date", { withTimezone: true }).notNull().defaultNow(),
    paymentMethod: paymentMethodEnum("payment_method").notNull().default("bank_transfer"),
    category: incomeCategoryEnum("category").notNull().default("project_fee"),
    notes: text("notes"),
    ...timestamps
  },
  (table) => ({
    userIdx: index("income_entries_user_id_idx").on(table.userId),
    paymentDateIdx: index("income_entries_payment_date_idx").on(table.paymentDate)
  })
);

export const files = pgTable(
  "files",
  {
    id: text("id").primaryKey(),
    ...owner,
    clientId: text("client_id").references(() => clients.id, { onDelete: "set null" }),
    projectId: text("project_id").references(() => projects.id, { onDelete: "set null" }),
    taskId: text("task_id").references(() => tasks.id, { onDelete: "set null" }),
    storagePath: text("storage_path").notNull(),
    fileName: text("file_name").notNull(),
    mimeType: text("mime_type").notNull(),
    fileSize: integer("file_size").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userIdx: index("files_user_id_idx").on(table.userId)
  })
);

export const activityEvents = pgTable(
  "activity_events",
  {
    id: text("id").primaryKey(),
    ...owner,
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id").notNull(),
    action: text("action").notNull(),
    metadataJson: jsonb("metadata_json").notNull().default(sql`'{}'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userIdx: index("activity_events_user_id_idx").on(table.userId),
    entityIdx: index("activity_events_entity_idx").on(table.entityType, table.entityId)
  })
);

export const userRelations = relations(user, ({ many, one }) => ({
  sessions: many(session),
  accounts: many(account),
  settings: one(workspaceSettings)
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, { fields: [session.userId], references: [user.id] })
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, { fields: [account.userId], references: [user.id] })
}));

export const clientRelations = relations(clients, ({ many, one }) => ({
  user: one(user, { fields: [clients.userId], references: [user.id] }),
  projects: many(projects),
  deals: many(deals),
  invoices: many(invoices),
  receipts: many(receipts),
  incomeEntries: many(incomeEntries)
}));

export const projectRelations = relations(projects, ({ many, one }) => ({
  user: one(user, { fields: [projects.userId], references: [user.id] }),
  client: one(clients, { fields: [projects.clientId], references: [clients.id] }),
  milestones: many(milestones),
  tasks: many(tasks),
  notes: many(notes),
  invoices: many(invoices),
  receipts: many(receipts),
  incomeEntries: many(incomeEntries)
}));

export const taskRelations = relations(tasks, ({ many, one }) => ({
  user: one(user, { fields: [tasks.userId], references: [user.id] }),
  project: one(projects, { fields: [tasks.projectId], references: [projects.id] }),
  milestone: one(milestones, { fields: [tasks.milestoneId], references: [milestones.id] }),
  checklistItems: many(taskChecklistItems),
  notes: many(notes)
}));

export const dealRelations = relations(deals, ({ many, one }) => ({
  user: one(user, { fields: [deals.userId], references: [user.id] }),
  client: one(clients, { fields: [deals.clientId], references: [clients.id] }),
  lineItems: many(dealLineItems),
  invoices: many(invoices)
}));

export const invoiceRelations = relations(invoices, ({ many, one }) => ({
  user: one(user, { fields: [invoices.userId], references: [user.id] }),
  client: one(clients, { fields: [invoices.clientId], references: [clients.id] }),
  project: one(projects, { fields: [invoices.projectId], references: [projects.id] }),
  deal: one(deals, { fields: [invoices.dealId], references: [deals.id] }),
  lineItems: many(invoiceLineItems),
  receipts: many(receipts),
  incomeEntries: many(incomeEntries)
}));

export const receiptRelations = relations(receipts, ({ one }) => ({
  user: one(user, { fields: [receipts.userId], references: [user.id] }),
  client: one(clients, { fields: [receipts.clientId], references: [clients.id] }),
  project: one(projects, { fields: [receipts.projectId], references: [projects.id] }),
  invoice: one(invoices, { fields: [receipts.invoiceId], references: [invoices.id] })
}));

export type Client = typeof clients.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Deal = typeof deals.$inferSelect;
export type Invoice = typeof invoices.$inferSelect;
export type Receipt = typeof receipts.$inferSelect;
export type IncomeEntry = typeof incomeEntries.$inferSelect;
export type Note = typeof notes.$inferSelect;
