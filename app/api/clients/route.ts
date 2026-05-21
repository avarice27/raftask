import { db } from "@/db";
import { clients } from "@/db/schema";
import { apiError, createId, readJson } from "@/lib/api";
import { requireUser } from "@/lib/session";
import { clientCreateSchema } from "@/lib/validations";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const user = await requireUser();
    const data = await db.select().from(clients).where(eq(clients.userId, user.id)).orderBy(desc(clients.updatedAt));
    return Response.json({ data });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const input = await readJson(request, clientCreateSchema);
    const [data] = await db
      .insert(clients)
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
