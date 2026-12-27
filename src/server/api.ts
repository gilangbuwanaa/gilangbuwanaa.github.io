import { headers } from "next/headers";
import { z } from "zod";
import { getAuth } from "./auth";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export const ok = (data: unknown, status = 200) => Response.json({ success: true, data }, { status });

export async function requireUser(role?: "admin") {
  const session = await (await getAuth()).api.getSession({ headers: await headers() });
  if (!session) throw new ApiError(401, "Silakan login dulu");
  if (role && session.user.role !== role) throw new ApiError(403, "Akses ditolak");
  return session.user;
}

export function handle<C>(fn: (req: Request, ctx: C) => Promise<Response>) {
  return async (req: Request, ctx: C) => {
    try {
      return await fn(req, ctx);
    } catch (e) {
      const status = e instanceof ApiError ? e.status : e instanceof z.ZodError || e instanceof SyntaxError ? 422 : 500;
      if (status === 500) console.error(e);
      const message =
        e instanceof ApiError ? e.message : status === 422 ? "Data tidak valid" : "Terjadi kesalahan server";
      return Response.json({ success: false, error: message }, { status });
    }
  };
}
