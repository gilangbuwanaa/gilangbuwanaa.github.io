import { z } from "zod";
import { ApiError, handle, ok, requireUser } from "@/server/api";
import { getItemRepository } from "@/server/repositories/item";

type Ctx = { params: Promise<{ id: string }> };
const body = z.object({ name: z.string().trim().min(1).max(100) });

export const PATCH = handle<Ctx>(async (req, { params }) => {
  const user = await requireUser();
  const { name } = body.parse(await req.json());
  const { id } = await params;
  if (!(await (await getItemRepository()).rename(user.id, id, name))) throw new ApiError(404, "Item tidak ditemukan");
  return ok({ id, name });
});

export const DELETE = handle<Ctx>(async (_req, { params }) => {
  const user = await requireUser();
  const { id } = await params;
  if (!(await (await getItemRepository()).remove(user.id, id))) throw new ApiError(404, "Item tidak ditemukan");
  return ok({ id });
});
