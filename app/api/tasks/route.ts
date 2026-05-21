import { db } from "@/db";
import { tasks } from "@/db/schema";
import { apiError, createId, readJson, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { taskCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(tasks).where(eq(tasks.userId, user.id)).orderBy(desc(tasks.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, taskCreateSchema);
    const [data] = await db
      .insert(tasks)
      .values({
        id: createId(),
        userId: user.id,
        ...input,
        dueDate: toDate(input.dueDate)
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
