import { expect, test } from "vitest";
import { cn } from "@/lib/cn";

test("class terakhir menang saat bentrok", () => {
  expect(cn("px-2", false, "px-4")).toBe("px-4");
});
