import { z } from "zod";
import { handle, ok, requireUser } from "@/server/api";
import { getItemRepository } from "@/server/repositories/item";

const query = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
const body = z.object({ name: z.string().trim().min(1).max(100) });

export const GET = handle(async (req) => {
  const user = await requireUser();
  const { page, limit } = query.parse(Object.fromEntries(new URL(req.url).searchParams));
  return ok(await (await getItemRepository()).list(user.id, page, limit));
});

export const POST = handle(async (req) => {
  const user = await requireUser();
  const { name } = body.parse(await req.json());
  return ok(await (await getItemRepository()).create(user.id, name), 201);
});
