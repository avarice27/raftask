import { db } from "@/db";
import { incomeEntries, invoices, projects, tasks } from "@/db/schema";
import { apiError } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { and, count, eq, gte, inArray, lt, sql } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const nextMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));

    const [activeProjects] = await db
      .select({ value: count() })
      .from(projects)
      .where(and(eq(projects.userId, user.id), inArray(projects.status, ["active", "waiting", "review"])));

    const [dueTasks] = await db
      .select({ value: count() })
      .from(tasks)
      .where(and(eq(tasks.userId, user.id), inArray(tasks.status, ["todo", "in_progress", "blocked", "review"])));

    const [unpaidInvoices] = await db
      .select({
        value: sql<string>`coalesce(sum(${invoices.totalAmount} - ${invoices.amountPaid}), 0)`
      })
      .from(invoices)
      .where(and(eq(invoices.userId, user.id), inArray(invoices.status, ["sent", "viewed", "partially_paid", "overdue"])));

    const [monthlyIncome] = await db
      .select({ value: sql<string>`coalesce(sum(${incomeEntries.amountNet}), 0)` })
      .from(incomeEntries)
      .where(
        and(
          eq(incomeEntries.userId, user.id),
          gte(incomeEntries.paymentDate, monthStart),
          lt(incomeEntries.paymentDate, nextMonth)
        )
      );

    return Response.json({
      data: {
        activeProjects: activeProjects.value,
        dueTasks: dueTasks.value,
        unpaidInvoices: unpaidInvoices.value,
        monthlyIncome: monthlyIncome.value
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
