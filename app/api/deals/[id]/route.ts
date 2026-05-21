import { db } from "@/db";
import { deals } from "@/db/schema";
import { apiError, notFound, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { dealUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db.select().from(deals).where(and(eq(deals.id, id), eq(deals.userId, user.id)));
    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, dealUpdateSchema);
    const [data] = await db
      .update(deals)
      .set({
        ...input,
        subtotalAmount: input.subtotalAmount === undefined ? undefined : toAmount(input.subtotalAmount),
        discountAmount: input.discountAmount === undefined ? undefined : toAmount(input.discountAmount),
        taxAmount: input.taxAmount === undefined ? undefined : toAmount(input.taxAmount),
        totalAmount: input.totalAmount === undefined ? undefined : toAmount(input.totalAmount),
        expectedStartDate: input.expectedStartDate === undefined ? undefined : toDate(input.expectedStartDate),
        expectedDueDate: input.expectedDueDate === undefined ? undefined : toDate(input.expectedDueDate),
        acceptedAt: input.acceptedAt === undefined ? undefined : toDate(input.acceptedAt),
        updatedAt: new Date()
      })
      .where(and(eq(deals.id, id), eq(deals.userId, user.id)))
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
      .update(deals)
      .set({ status: "expired", updatedAt: new Date() })
      .where(and(eq(deals.id, id), eq(deals.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
