interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
}

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <article className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm shadow-stone-200/40">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">
        {value}
      </p>
      {hint ? <p className="mt-2 text-sm text-stone-500">{hint}</p> : null}
    </article>
  );
}