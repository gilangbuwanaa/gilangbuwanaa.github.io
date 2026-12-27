import type { ReactNode } from "react";
import { EmptyState } from "./empty-state";

export type Column<T> = { header: string; cell: (row: T) => ReactNode };
type Props<T> = { columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string; emptyMessage?: string };

export function Table<T>({ columns, rows, rowKey, emptyMessage = "Belum ada data." }: Props<T>) {
  if (rows.length === 0) return <EmptyState message={emptyMessage} />;
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface">
          <tr>
            {columns.map((c) => (
              <th key={c.header} className="p-3 font-semibold">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-t border-line">
              {columns.map((c) => (
                <td key={c.header} className="p-3">
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
