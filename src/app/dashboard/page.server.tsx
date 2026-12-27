import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Card, EmptyState } from "@/components/ui";
import { getAuth } from "@/server/auth";
import { getItemRepository } from "@/server/repositories/item";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const session = await (await getAuth()).api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const items = await (await getItemRepository()).list(session.user.id, 1, 20);

  return (
    <Card>
      <h1 className="text-xl font-semibold">Halo, {session.user.name}</h1>
      {items.length === 0 ? (
        <EmptyState message="Belum ada item. Tambahkan lewat POST /api/v1/items." />
      ) : (
        <ul className="mt-3">
          {items.map((i) => (
            <li key={i.id} className="border-t border-line py-2">
              {i.name}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
