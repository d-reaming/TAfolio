import type { Project } from '../../types';

interface FilterBarProps {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export default function FilterBar({ categories, active, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      <button
        onClick={() => onChange('全部')}
        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
          active === '全部'
            ? 'bg-gold text-ink'
            : 'bg-white border border-ink/10 text-ink-light hover:border-gold/40 hover:text-gold'
        }`}
      >
        全部
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            active === cat
              ? 'bg-gold text-ink'
              : 'bg-white border border-ink/10 text-ink-light hover:border-gold/40 hover:text-gold'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
