# Komponen UI

Impor dari satu tempat. Contoh langsung ada di halaman `/components`
(hapus folder `src/app/components` sebelum rilis).

```tsx
import { Button, Modal, Table, useToast } from "@/components/ui";
```

| Komponen     | Props utama                                    |
| ------------ | ---------------------------------------------- |
| `Button`     | `variant`: primary, outline, danger. `loading` |
| `Input`      | `label` (wajib) dan atribut input biasa        |
| `Card`       | atribut `div` biasa                            |
| `Modal`      | `open`, `onClose`, `title`                     |
| `Table`      | `columns`, `rows`, `rowKey`, `emptyMessage`    |
| `Pagination` | `page`, `hasNext`, `onChange`                  |
| `EmptyState` | `message`                                      |
| `Spinner`    | `label`                                        |

## Toast

```tsx
"use client";
const toast = useToast();
toast("Tersimpan");
toast("Gagal menyimpan", "error");
```

## Table

`columns` berisi fungsi, jadi pakai `Table` di dalam client component.

```tsx
<Table rows={users} rowKey={(u) => u.id} columns={[{ header: "Nama", cell: (u) => u.name }]} />
```

## Aturan konsistensi

- Pakai token warna (`bg-primary`, `text-muted`), bukan `bg-blue-600`.
- Gabungkan class dengan `cn()` dari `@/lib/cn`.
- Komponen baru ditaruh di `components/ui` dan diekspor lewat `index.ts`.
