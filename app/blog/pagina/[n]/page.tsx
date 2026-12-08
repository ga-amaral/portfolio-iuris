import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { BlogListing } from "@/components/blog/blog-listing";
import { getPageCount } from "@/lib/blog";

type Props = { params: Promise<{ n: string }> };

// Rota bloqueante: o número da página é validado antes da resposta, então páginas inexistentes devolvem 404 de verdade.
export const instant = false;

export async function generateStaticParams() {
  const total = getPageCount();
  // Cache Components exige ao menos um exemplo, mesmo com uma página só.
  return total > 1
    ? Array.from({ length: total - 1 }, (_, i) => ({ n: String(i + 2) }))
    : [{ n: "2" }];
}

function parsePage(n: string): number {
  return /^\d{1,4}$/.test(n) ? Number(n) : NaN;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params;
  const page = parsePage(n);
  if (!(page >= 2) || page > getPageCount()) notFound();
  return {
    title: `Blog – página ${page} | Iuris Midia`,
    alternates: { canonical: `https://iurismidia.com.br/blog/pagina/${page}` },
  };
}

export default async function BlogPagePaginated({ params }: Props) {
  const { n } = await params;
  const page = parsePage(n);
  if (page === 1) redirect("/blog");
  if (!(page >= 2) || page > getPageCount()) notFound();
  return <BlogListing page={page} />;
}
