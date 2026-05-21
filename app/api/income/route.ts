import { db } from "@/db";
import { incomeEntries } from "@/db/schema";
import { apiError, createId, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { incomeCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db
      .select()
      .from(incomeEntries)
      .where(eq(incomeEntries.userId, user.id))
      .orderBy(desc(incomeEntries.paymentDate));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, incomeCreateSchema);
    const [data] = await db
      .insert(incomeEntries)
      .values({
        id: createId(),
        userId: user.id,
        ...input,
        amountGross: toAmount(input.amountGross),
        platformFee: toAmount(input.platformFee),
        taxAmount: toAmount(input.taxAmount),
        amountNet: toAmount(input.amountNet),
        paymentDate: toDate(input.paymentDate) ?? new Date()
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
