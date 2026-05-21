import { db } from "@/db";
import { tasks } from "@/db/schema";
import { apiError, notFound, readJson, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { taskUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db.select().from(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, user.id)));
    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, taskUpdateSchema);
    const [data] = await db
      .update(tasks)
      .set({
        ...input,
        dueDate: input.dueDate === undefined ? undefined : toDate(input.dueDate),
        completedAt: input.completedAt === undefined ? undefined : toDate(input.completedAt),
        updatedAt: new Date()
      })
      .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)))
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
      .update(tasks)
      .set({ archivedAt: new Date(), status: "canceled", updatedAt: new Date() })
      .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
