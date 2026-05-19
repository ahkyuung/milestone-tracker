"use client";

interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  selected: T;
  onChange: (value: T) => void;
}

export const SegmentedControl = <T extends string>({ options, selected, onChange }: SegmentedControlProps<T>) => {
  return (
    <div className="flex rounded-lg p-1" style={{ background: "var(--bg-wash)" }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className="flex-1 py-1.5 text-sm font-medium rounded-md transition-colors"
          style={{
            background: selected === opt.value ? "var(--surface)" : "transparent",
            color: selected === opt.value ? "var(--text)" : "var(--muted)",
            boxShadow: selected === opt.value ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};
