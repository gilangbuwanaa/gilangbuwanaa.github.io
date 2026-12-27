import { Inbox } from "lucide-react";

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="grid justify-items-center gap-2 py-10 text-muted">
      <Inbox aria-hidden /> <p>{message}</p>
    </div>
  );
}
