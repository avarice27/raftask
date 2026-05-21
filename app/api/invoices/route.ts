import { db } from "@/db";
import { invoices } from "@/db/schema";
import { apiError, createId, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { invoiceCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(invoices).where(eq(invoices.userId, user.id)).orderBy(desc(invoices.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, invoiceCreateSchema);
    const [data] = await db
      .insert(invoices)
      .values({
        id: createId(),
        userId: user.id,
        ...input,
        issueDate: toDate(input.issueDate) ?? new Date(),
        dueDate: toDate(input.dueDate),
        subtotalAmount: toAmount(input.subtotalAmount),
        discountAmount: toAmount(input.discountAmount),
        taxAmount: toAmount(input.taxAmount),
        totalAmount: toAmount(input.totalAmount),
        amountPaid: toAmount(input.amountPaid),
        sentAt: toDate(input.sentAt),
        paidAt: toDate(input.paidAt),
        voidedAt: toDate(input.voidedAt)
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
