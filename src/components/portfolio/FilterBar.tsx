import { categories } from '../../data/projects';

export default function FilterBar({ active, onChange }: { active: string; onChange: (c: string) => void }) {
  return <div className="filters" role="group" aria-label="按项目类别筛选">
    {categories.map(category =>
      <button key={category} aria-pressed={category === active} onClick={() => onChange(category)}>{category}</button>
    )}
  </div>;
}
