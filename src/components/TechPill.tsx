// src/components/TechPill.tsx
import TechIcon from "./TechIcon";

/** lekka utilka do łączenia klas bez zewn. paczek */
function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

type Variant = "solid" | "outline";
type Size = "sm" | "md";

export default function TechPill({
  name,
  variant = "outline",
  active = false,
  size = "md",
  showIcon = true,
  className,
  children,
}: {
  name: string;
  variant?: Variant;
  active?: boolean;
  size?: Size;
  showIcon?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const k = normalize(name);

  const accent = active || variant === "solid"
    ? "border-emerald-chip bg-emerald-placeholder"
    : "border-violet-chip bg-surface";

  const sizes = {
    sm: { wrap: "px-2.5 py-1 text-[13px] leading-none", iconWrap: "h-5 w-5", icon: "h-4 w-4",   gap: "gap-1.5" },
    md: { wrap: "px-3.5 py-1.5 text-sm  leading-none", iconWrap: "h-6 w-6", icon: "h-5 w-5",   gap: "gap-2"   },
  }[size];

  return (
    <span
      className={cx(
        "relative inline-flex items-center rounded-full font-semibold transition-all duration-200 pill-sheen hover:-translate-y-0.5",
        sizes.wrap,
        sizes.gap,
        "border text-foreground",
        accent,
        className
      )}
      title={typeof name === "string" ? name : String(name)}
      role="note"
    >
      {showIcon && (
        <span
          className={cx(
            "inline-flex items-center justify-center rounded-full backdrop-blur-[1px] drop-shadow-sm",
            sizes.iconWrap
          )}
          aria-hidden
        >
          <TechIcon
            name={k}
            className={sizes.icon}
          />
        </span>
      )}
      <span>{children ?? name}</span>
    </span>
  );
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}
