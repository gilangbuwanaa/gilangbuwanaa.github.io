"use client";
import { useState } from "react";
import { Button, Input, Modal, Pagination, Table, useToast } from "@/components/ui";

const data = ["Kopi", "Teh", "Susu", "Jus", "Air"].map((name, i) => ({ id: String(i), name }));

export default function ComponentsPage() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const toast = useToast();

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-bold">Contoh komponen</h1>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setOpen(true)}>Buka modal</Button>
        <Button variant="outline" onClick={() => toast("Perubahan disimpan")}>
          Toast sukses
        </Button>
        <Button variant="danger" onClick={() => toast("Gagal menghapus", "error")}>
          Toast error
        </Button>
        <Button loading>Menyimpan</Button>
      </div>
      <Table
        rows={data.slice((page - 1) * 2, page * 2)}
        rowKey={(r) => r.id}
        columns={[{ header: "Nama", cell: (r) => r.name }]}
      />
      <Pagination page={page} hasNext={page * 2 < data.length} onChange={setPage} />
      <Modal open={open} onClose={() => setOpen(false)} title="Tambah item">
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            toast("Contoh: item disimpan");
          }}
        >
          <Input label="Nama item" required />
          <Button>Simpan</Button>
        </form>
      </Modal>
    </div>
  );
}
