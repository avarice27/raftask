import { db } from "@/db";
import { receipts } from "@/db/schema";
import { apiError, notFound, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { receiptUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db.select().from(receipts).where(and(eq(receipts.id, id), eq(receipts.userId, user.id)));
    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, receiptUpdateSchema);
    const [data] = await db
      .update(receipts)
      .set({
        ...input,
        paymentDate: input.paymentDate === undefined ? undefined : (toDate(input.paymentDate) ?? undefined),
        amountPaid: input.amountPaid === undefined ? undefined : toAmount(input.amountPaid),
        updatedAt: new Date()
      })
      .where(and(eq(receipts.id, id), eq(receipts.userId, user.id)))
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
      .update(receipts)
      .set({ status: "void", updatedAt: new Date() })
      .where(and(eq(receipts.id, id), eq(receipts.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
