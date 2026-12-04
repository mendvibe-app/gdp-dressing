type SpeciesOption = {
  id: string;
  label: string;
};

type SpeciesFilterProps = {
  options: readonly SpeciesOption[];
  value: string | null;
  onChange: (id: string | null) => void;
};

export function SpeciesFilter({ options, value, onChange }: SpeciesFilterProps) {
  return (
    <div className="species-filter" role="group" aria-label="Filter by species in the name" data-testid="species-filter">
      <button
        type="button"
        aria-pressed={value === null}
        data-testid="species-option-all"
        onClick={() => onChange(null)}
      >
        All
      </button>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          data-testid={`species-option-${option.id}`}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
