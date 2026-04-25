import type { FilterType } from '../context/TaskContext';

interface FilterBarProps {
  currentFilter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export function FilterBar({ currentFilter, setFilter }: FilterBarProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'Todas', value: 'all' },
    { label: 'Pendentes', value: 'pending' },
    { label: 'Concluídas', value: 'completed' },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
            currentFilter === f.value
              ? 'bg-slate-800 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
