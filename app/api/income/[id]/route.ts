import { db } from "@/db";
import { incomeEntries } from "@/db/schema";
import { apiError, notFound, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { incomeUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db
      .select()
      .from(incomeEntries)
      .where(and(eq(incomeEntries.id, id), eq(incomeEntries.userId, user.id)));
    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, incomeUpdateSchema);
    const [data] = await db
      .update(incomeEntries)
      .set({
        ...input,
        amountGross: input.amountGross === undefined ? undefined : toAmount(input.amountGross),
        platformFee: input.platformFee === undefined ? undefined : toAmount(input.platformFee),
        taxAmount: input.taxAmount === undefined ? undefined : toAmount(input.taxAmount),
        amountNet: input.amountNet === undefined ? undefined : toAmount(input.amountNet),
        paymentDate: input.paymentDate === undefined ? undefined : (toDate(input.paymentDate) ?? undefined),
        updatedAt: new Date()
      })
      .where(and(eq(incomeEntries.id, id), eq(incomeEntries.userId, user.id)))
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
      .delete(incomeEntries)
      .where(and(eq(incomeEntries.id, id), eq(incomeEntries.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
