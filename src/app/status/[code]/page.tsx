import { StatusScreen, statuses, type StatusCode } from "@/components/layout/status-screen";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(statuses).map((code) => ({ code }));
}

export default async function StatusPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <StatusScreen code={code as StatusCode} />;
}
