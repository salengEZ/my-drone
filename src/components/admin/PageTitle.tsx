import type { ReactNode } from 'react';

export default function PageTitle({ title, desc, actions }: { title: string; desc?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">{title}</h1>
        {desc && <p className="mt-1 text-muted">{desc}</p>}
      </div>
      {actions}
    </div>
  );
}
