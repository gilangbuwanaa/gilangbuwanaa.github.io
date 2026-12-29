import { WinCard } from "@/components/home/win-card";
import { socials } from "@/data/socials";

export function SocialsCard() {
  return (
    <WinCard
      image="/img/home/sws-img.webp"
      alt="Foto Gilang"
      subtitle={
        <>
          <p aria-hidden className="text-sm">
            ✧✧✧✧✧
          </p>
          <p className="text-[10px]">SOCIAL MEDIA</p>
        </>
      }
    >
      {/* Tiga baris terlihat, Spotify muncul saat di-scroll */}
      <div className="max-h-64 overflow-y-auto overscroll-contain scrollbar-none">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.url || undefined}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 border-b border-fg/20 py-3.5 uppercase"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs">{s.name}</span>
              <span className="block text-base leading-6 font-semibold">{s.handle}</span>
            </span>
            <img src={s.icon} alt="" className="mr-3 size-14 shrink-0 rounded-md object-contain" />
          </a>
        ))}
      </div>
    </WinCard>
  );
}
