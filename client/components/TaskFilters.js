import { FILTERS } from '@/lib/constants';

export default function TaskFilters({ value, onChange }) {
  return (
    <div className="filters" role="tablist">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          type="button"
          role="tab"
          aria-selected={value === f.value}
          className={value === f.value ? 'active' : ''}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
