import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = { labels: string[]; index: number; onChange: (index: number) => void; name: string; className?: string };

const arrow = "grid size-10 place-items-center rounded-full border-2 border-fg hover:bg-fg hover:text-bg";

export function SliderControls({ labels, index, onChange, name, className = "" }: Props) {
  const move = (step: number) => onChange((index + step + labels.length) % labels.length);

  return (
    <div className={`flex items-center justify-center gap-4 rounded-xl bg-surface px-3 py-2 ${className}`}>
      <button type="button" onClick={() => move(-1)} aria-label={`Previous ${name}`} className={arrow}>
        <ArrowLeft className="size-5" />
      </button>
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          onClick={() => onChange(i)}
          aria-label={label}
          aria-current={i === index}
          className={`rounded-full bg-fg ${i === index ? "size-4" : "size-2.5 opacity-80"}`}
        />
      ))}
      <button type="button" onClick={() => move(1)} aria-label={`Next ${name}`} className={arrow}>
        <ArrowRight className="size-5" />
      </button>
    </div>
  );
}
