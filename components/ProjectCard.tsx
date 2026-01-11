import { Badge } from "@/components/Badge";

export function ProjectCard({
  title,
  year,
  description,
  tags,
  href
}: {
  title: string;
  year: string;
  description: string;
  tags: string[];
  href?: string;
}) {
  const Card = (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            {description}
          </p>
        </div>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{year}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
    </div>
  );

  if (!href) return Card;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {Card}
    </a>
  );
}
