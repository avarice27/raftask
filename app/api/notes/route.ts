import { db } from "@/db";
import { notes } from "@/db/schema";
import { apiError, createId, readJson } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { noteCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(notes).where(eq(notes.userId, user.id)).orderBy(desc(notes.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, noteCreateSchema);
    const [data] = await db
      .insert(notes)
      .values({
        id: createId(),
        userId: user.id,
        ...input
      })
      .returning();

    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
