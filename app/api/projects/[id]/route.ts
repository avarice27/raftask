import { db } from "@/db";
import { projects } from "@/db/schema";
import { apiError, notFound, readJson, toAmount, toDate } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { projectUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db
      .select()
      .from(projects)
      .where(and(eq(projects.id, id), eq(projects.userId, user.id)));

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, projectUpdateSchema);
    const [data] = await db
      .update(projects)
      .set({
        ...input,
        startDate: input.startDate === undefined ? undefined : toDate(input.startDate),
        dueDate: input.dueDate === undefined ? undefined : toDate(input.dueDate),
        budgetAmount: input.budgetAmount === undefined ? undefined : toAmount(input.budgetAmount),
        updatedAt: new Date()
      })
      .where(and(eq(projects.id, id), eq(projects.userId, user.id)))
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
      .update(projects)
      .set({ archivedAt: new Date(), status: "archived", updatedAt: new Date() })
      .where(and(eq(projects.id, id), eq(projects.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
