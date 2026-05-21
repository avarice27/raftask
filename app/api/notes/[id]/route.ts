import { db } from "@/db";
import { notes } from "@/db/schema";
import { apiError, notFound, readJson } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { noteUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db.select().from(notes).where(and(eq(notes.id, id), eq(notes.userId, user.id)));
    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, noteUpdateSchema);
    const [data] = await db
      .update(notes)
      .set({ ...input, updatedAt: new Date() })
      .where(and(eq(notes.id, id), eq(notes.userId, user.id)))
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
      .delete(notes)
      .where(and(eq(notes.id, id), eq(notes.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
