import { db } from "@/db";
import { clients } from "@/db/schema";
import { apiError, notFound, readJson } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { clientUpdateSchema } from "@/lib/validations";
import { and, eq } from "drizzle-orm";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const [data] = await db
      .select()
      .from(clients)
      .where(and(eq(clients.id, id), eq(clients.userId, user.id)));

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const input = await readJson(request, clientUpdateSchema);
    const [data] = await db
      .update(clients)
      .set({ ...input, updatedAt: new Date() })
      .where(and(eq(clients.id, id), eq(clients.userId, user.id)))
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
      .update(clients)
      .set({ archivedAt: new Date(), status: "archived", updatedAt: new Date() })
      .where(and(eq(clients.id, id), eq(clients.userId, user.id)))
      .returning();

    return data ? Response.json({ data }) : notFound();
  } catch (error) {
    return apiError(error);
  }
}
