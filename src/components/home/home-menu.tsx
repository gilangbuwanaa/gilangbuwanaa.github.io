import { cn } from "@/lib/cn";

const menuItems = [
  { id: "profile", label: "PROFILE" },
  { id: "socials", label: "SOCIALS" },
  { id: "settings", label: "SETTINGS" },
  { id: "contact", label: "CONTACT" },
] as const;

export type MenuId = (typeof menuItems)[number]["id"];

export function HomeMenu({ active, onSelect }: { active: MenuId; onSelect: (id: MenuId) => void }) {
  return (
    <div className="m-4 flex flex-col gap-4">
      {menuItems.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          aria-pressed={item.id === "profile" || item.id === "socials" ? active === item.id : undefined}
          className={cn(
            "flex gap-4 p-4 text-left text-xl hover:cursor-pointer",
            active === item.id
              ? "rounded-sm bg-primary font-extrabold text-on-primary"
              : "holo-hover rounded-sm border-b border-line font-medium",
          )}
        >
          <span>0{index + 1}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
