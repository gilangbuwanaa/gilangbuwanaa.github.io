import { expect, test } from "vitest";
import { ApiError, handle, ok } from "@/server/api";

const request = new Request("http://localhost");

test("ok membungkus data", async () => {
  expect(await ok({ id: 1 }).json()).toEqual({ success: true, data: { id: 1 } });
});

test("ApiError menjadi response dengan status yang sesuai", async () => {
  const route = handle(async () => {
    throw new ApiError(404, "Tidak ada");
  });
  const response = await route(request, {});
  expect(response.status).toBe(404);
  expect(await response.json()).toEqual({ success: false, error: "Tidak ada" });
});
