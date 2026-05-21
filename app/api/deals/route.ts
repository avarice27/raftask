import { db } from "@/db";
import { deals } from "@/db/schema";
import { apiError, createId, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { dealCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(deals).where(eq(deals.userId, user.id)).orderBy(desc(deals.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, dealCreateSchema);
    const [data] = await db
      .insert(deals)
      .values({
        id: createId(),
        userId: user.id,
        ...input,
        subtotalAmount: toAmount(input.subtotalAmount),
        discountAmount: toAmount(input.discountAmount),
        taxAmount: toAmount(input.taxAmount),
        totalAmount: toAmount(input.totalAmount),
        expectedStartDate: toDate(input.expectedStartDate),
        expectedDueDate: toDate(input.expectedDueDate),
        acceptedAt: toDate(input.acceptedAt)
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
