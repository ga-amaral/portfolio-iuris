import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/blog-listing";

export const metadata: Metadata = {
  title: "Blog | Iuris Midia",
  description: "Estratégia, tracking e automação na prática para transformar leads em clientes.",
  alternates: { canonical: "https://iurismidia.com.br/blog" },
};

export default function BlogPage() {
  return <BlogListing page={1} />;
}
