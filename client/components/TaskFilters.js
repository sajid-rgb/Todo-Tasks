import Link from 'next/link';
import { FILTERS } from '@/lib/constants';

// Server Component: each filter is a plain link that changes ?status= in the URL.
export default function TaskFilters({ value }) {
  return (
    <nav className="filters" aria-label="Filter tasks">
      {FILTERS.map((f) => (
        <Link
          key={f.value}
          href={f.value === 'all' ? '/' : `/?status=${f.value}`}
          className={`filter${value === f.value ? ' active' : ''}`}
          aria-current={value === f.value ? 'page' : undefined}
        >
          {f.label}
        </Link>
      ))}
    </nav>
  );
}
