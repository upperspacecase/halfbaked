import { DONENESS_LEVELS, DonenessLevel } from "@/lib/data";

const DONENESS_COLORS: Record<DonenessLevel, string> = {
  "Napkin Sketch": "bg-red-500",
  Wireframes: "bg-amber-500",
  Prototype: "bg-amber-400",
  MVP: "bg-amber-400",
  "Almost There": "bg-emerald-500",
  "Just Needs Polish": "bg-emerald-600",
};

const DONENESS_TEXT_COLORS: Record<DonenessLevel, string> = {
  "Napkin Sketch": "text-red-700",
  Wireframes: "text-amber-700",
  Prototype: "text-amber-700",
  MVP: "text-amber-700",
  "Almost There": "text-emerald-700",
  "Just Needs Polish": "text-emerald-700",
};

const DONENESS_BG_COLORS: Record<DonenessLevel, string> = {
  "Napkin Sketch": "bg-red-50",
  Wireframes: "bg-amber-50",
  Prototype: "bg-amber-50",
  MVP: "bg-amber-50",
  "Almost There": "bg-emerald-50",
  "Just Needs Polish": "bg-emerald-50",
};

export function DonenessBadge({ level }: { level: DonenessLevel }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${DONENESS_BG_COLORS[level]} ${DONENESS_TEXT_COLORS[level]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DONENESS_COLORS[level]}`} />
      {level}
    </span>
  );
}

export function DonenessMeter({
  level,
  compact = false,
}: {
  level: DonenessLevel;
  compact?: boolean;
}) {
  const currentIndex = DONENESS_LEVELS.indexOf(level);

  if (compact) {
    return <DonenessBadge level={level} />;
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-stone-700">
          Doneness
        </span>
        <DonenessBadge level={level} />
      </div>
      <div className="flex gap-1">
        {DONENESS_LEVELS.map((stage, i) => (
          <div
            key={stage}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i <= currentIndex
                ? DONENESS_COLORS[level]
                : "bg-stone-200"
            }`}
            title={stage}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-stone-400">
        <span>Napkin Sketch</span>
        <span>Just Needs Polish</span>
      </div>
    </div>
  );
}
