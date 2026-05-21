import { ZodError, type ZodSchema } from "zod";

export function createId() {
  return crypto.randomUUID();
}

export async function readJson<T>(request: Request, schema: ZodSchema<T>) {
  const body = await request.json().catch(() => null);
  return schema.parse(body);
}

export function toDate(value: string | Date | null | undefined) {
  if (!value) return null;
  return value instanceof Date ? value : new Date(value);
}

export function toAmount(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") return "0";
  return String(value);
}

export function apiError(error: unknown) {
  if (error instanceof Response) {
    return error;
  }

  if (error instanceof ZodError) {
    return Response.json(
      {
        error: "Validation failed",
        issues: error.issues
      },
      { status: 400 }
    );
  }

  console.error(error);
  return Response.json({ error: "Internal server error" }, { status: 500 });
}

export function notFound() {
  return Response.json({ error: "Not found" }, { status: 404 });
}
