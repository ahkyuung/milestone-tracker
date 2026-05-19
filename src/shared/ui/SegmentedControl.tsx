"use client";

interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  selected: T;
  onChange: (value: T) => void;
}

export const SegmentedControl = <T extends string>({ options, selected, onChange }: SegmentedControlProps<T>) => {
  return (
    <div className="flex bg-gray-100 rounded-lg p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${
            selected === opt.value ? "bg-white text-black shadow-sm" : "text-gray-500"
          }`}
        >{opt.label}</button>
      ))}
    </div>
  );
};
