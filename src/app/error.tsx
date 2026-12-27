"use client";
import { Button } from "@/components/ui";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="grid justify-items-start gap-3 py-10">
      <h1 className="text-xl font-semibold">Halaman gagal dimuat</h1>
      <p className="text-muted">Periksa koneksi Anda, lalu coba lagi.</p>
      <Button onClick={reset}>Coba lagi</Button>
    </div>
  );
}
