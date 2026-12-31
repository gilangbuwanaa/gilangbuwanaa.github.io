import { research } from "@/data/research";

const button = "mt-auto rounded-full border border-on-glass py-3 text-center text-sm";

export function ResearchCards() {
  return research.map((item, i) => (
    <article
      key={item.title}
      className="flex h-full w-[min(23rem,100%)] min-w-0 shrink-0 snap-start flex-col overflow-y-auto rounded-2xl bg-linear-to-b from-glass via-glass to-glass-tint p-4 text-on-glass backdrop-blur-2xl sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p>Research {String(i + 1).padStart(2, "0")}</p>
          <p className="text-xs opacity-60">{item.date}</p>
        </div>
        {item.badge && <span className="rounded-full bg-accent px-2 py-0.5 text-xs">{item.badge}</span>}
      </div>
      <h2 className="mt-4 font-semibold">{item.title}</h2>
      <p className="mt-3 text-sm opacity-60">{item.description}</p>
      <dl className="my-auto grid gap-3 py-4 text-center">
        {item.metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse">
            <dt className="text-xs font-semibold">{m.label}</dt>
            <dd className="text-4xl font-bold sm:text-6xl">{m.value}</dd>
          </div>
        ))}
      </dl>
      {item.url ? (
        <a href={item.url} target="_blank" rel="noreferrer" className={`${button} hover:bg-on-glass hover:text-ink`}>
          Check Full Paper
        </a>
      ) : (
        <button type="button" disabled className={`${button} opacity-50`}>
          Check Full Paper
        </button>
      )}
    </article>
  ));
}
