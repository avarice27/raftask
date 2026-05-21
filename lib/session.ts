import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function getCurrentSession() {
  return auth.api.getSession({
    headers: await headers()
  });
}

export async function requireUser() {
  const session = await getCurrentSession();

  if (!session?.user?.id) {
    throw new Response("Unauthorized", { status: 401 });
  }

  return session.user;
}
