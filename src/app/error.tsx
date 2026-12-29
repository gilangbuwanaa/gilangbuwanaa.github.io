"use client";
import { pill, StatusScreen } from "@/components/layout/status-screen";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <StatusScreen
      code="500"
      action={
        <button type="button" onClick={reset} className={pill}>
          Try again
        </button>
      }
    />
  );
}
