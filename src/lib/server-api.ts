import { auth } from "@clerk/nextjs/server";

const SERVER_URL = process.env.SERVER_URL ?? "http://localhost:4000";

export async function serverFetch(path: string, init: RequestInit = {}) {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) throw new Error("Not signed in");

  return fetch(`${SERVER_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: { ...init.headers, Authorization: `Bearer ${token}` },
  });
}
