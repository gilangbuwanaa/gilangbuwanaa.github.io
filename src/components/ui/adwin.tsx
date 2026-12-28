export function AdWin() {
  return (
    <div className="mx-4 flex items-center gap-3 rounded-md border border-black/20 p-2">
      <img src="/img/adimg.webp" alt="" className="h-18 w-0 min-w-0 flex-1 rounded object-cover" />
      <div className="shrink-0 text-sm whitespace-nowrap">
        <p className="text-xs">Status:</p>
        <p className="border-b border-black/20 pb-1">OPEN TO WORK</p>
        <p className="pt-1">Need Job ASAP!</p>
      </div>
    </div>
  );
}
