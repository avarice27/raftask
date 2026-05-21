import { db } from "@/db";
import { projects } from "@/db/schema";
import { apiError, createId, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { projectCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(projects).where(eq(projects.userId, user.id)).orderBy(desc(projects.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, projectCreateSchema);
    const [data] = await db
      .insert(projects)
      .values({
        id: createId(),
        userId: user.id,
        ...input,
        startDate: toDate(input.startDate),
        dueDate: toDate(input.dueDate),
        budgetAmount: toAmount(input.budgetAmount)
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
