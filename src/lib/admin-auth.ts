import { headers } from "next/headers";
import { auth } from "./auth";

export async function isAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  return (
    !!session && (session.user as { role?: string }).role === "admin"
  );
}
