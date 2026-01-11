export function Timeline({
  items
}: {
  items: Array<{
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }>;
}) {
  return (
    <ol className="relative border-s border-zinc-200 dark:border-zinc-800">
      {items.map((it, idx) => (
        <li key={idx} className="ms-6 py-6">
          <span className="absolute -start-1.5 mt-2 h-3 w-3 rounded-full bg-zinc-900 dark:bg-zinc-200" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold">
              {it.role}{" "}
              <span className="text-zinc-500 dark:text-zinc-400">
                — {it.company}
              </span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{it.period}</p>
          </div>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm text-zinc-700 dark:text-zinc-200">
            {it.bullets.map((b, j) => (
              <li key={j}>{b}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
