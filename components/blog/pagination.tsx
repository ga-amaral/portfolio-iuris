import Link from "next/link";

export const pageHref = (n: number) => (n <= 1 ? "/blog" : `/blog/pagina/${n}`);

export function Pagination({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === total || Math.abs(n - current) <= 1,
  );
  const item = "rounded-lg border border-[#6ea2ff]/25 bg-white/[0.03] px-3 py-2 text-sm hover:border-[#6ea2ff]/60 hover:text-white";
  return (
    <nav aria-label="Paginação do blog" className="mt-10">
      <ul className="flex flex-wrap items-center justify-center gap-2 text-muted">
        {current > 1 && <li><Link href={pageHref(current - 1)} rel="prev" className={item}>« Anterior</Link></li>}
        {pages.map((n, i) => (
          <li key={n} className="flex items-center gap-2">
            {i > 0 && n - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
            {n === current
              ? <span aria-current="page" className={`${item} border-[#6ea2ff] bg-[#3b7bff]/20 text-white`}>{n}</span>
              : <Link href={pageHref(n)} className={item}>{n}</Link>}
          </li>
        ))}
        {current < total && <li><Link href={pageHref(current + 1)} rel="next" className={item}>Seguinte »</Link></li>}
      </ul>
    </nav>
  );
}
