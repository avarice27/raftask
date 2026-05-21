import { db } from "@/db";
import { invoices } from "@/db/schema";
import { apiError, notFound, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { invoiceUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db.select().from(invoices).where(and(eq(invoices.id, id), eq(invoices.userId, user.id)));
    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, invoiceUpdateSchema);
    const [data] = await db
      .update(invoices)
      .set({
        ...input,
        issueDate: input.issueDate === undefined ? undefined : (toDate(input.issueDate) ?? undefined),
        dueDate: input.dueDate === undefined ? undefined : toDate(input.dueDate),
        subtotalAmount: input.subtotalAmount === undefined ? undefined : toAmount(input.subtotalAmount),
        discountAmount: input.discountAmount === undefined ? undefined : toAmount(input.discountAmount),
        taxAmount: input.taxAmount === undefined ? undefined : toAmount(input.taxAmount),
        totalAmount: input.totalAmount === undefined ? undefined : toAmount(input.totalAmount),
        amountPaid: input.amountPaid === undefined ? undefined : toAmount(input.amountPaid),
        sentAt: input.sentAt === undefined ? undefined : toDate(input.sentAt),
        paidAt: input.paidAt === undefined ? undefined : toDate(input.paidAt),
        voidedAt: input.voidedAt === undefined ? undefined : toDate(input.voidedAt),
        updatedAt: new Date()
      })
      .where(and(eq(invoices.id, id), eq(invoices.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db
      .update(invoices)
      .set({ status: "void", voidedAt: new Date(), updatedAt: new Date() })
      .where(and(eq(invoices.id, id), eq(invoices.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
