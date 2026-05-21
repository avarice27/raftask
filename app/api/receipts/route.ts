import { db } from "@/db";
import { receipts } from "@/db/schema";
import { apiError, createId, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { receiptCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(receipts).where(eq(receipts.userId, user.id)).orderBy(desc(receipts.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, receiptCreateSchema);
    const [data] = await db
      .insert(receipts)
      .values({
        id: createId(),
        userId: user.id,
        ...input,
        paymentDate: toDate(input.paymentDate) ?? new Date(),
        amountPaid: toAmount(input.amountPaid)
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
