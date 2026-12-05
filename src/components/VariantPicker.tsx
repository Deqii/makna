import type { Varian } from '../types/content';

type VariantPickerProps = {
  varian: readonly Varian[];
  activeId: string;
  onChange: (id: string) => void;
};

export function VariantPicker({ varian, activeId, onChange }: VariantPickerProps) {
  if (varian.length <= 1) {
    return null;
  }

  return (
    <div className="variants" role="group" aria-label="Versi bacaan">
      {varian.map((item) => (
        <button
          key={item.id}
          type="button"
          className="variant"
          aria-pressed={item.id === activeId}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
