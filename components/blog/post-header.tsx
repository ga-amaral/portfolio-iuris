import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import type { BlogPost } from "@/lib/blog";
import { PostMeta } from "./post-card";
import { PostCover } from "./post-cover";

/**
 * Título do post em serif, com a palavra de destaque em itálico azul (como na home).
 * Usa a parte depois de ":" quando existe; senão, a última palavra.
 */
function AccentTitle({ title }: { title: string }) {
  const colon = title.indexOf(": ");
  let head: string;
  let accent: string;
  if (colon >= 0) {
    head = title.slice(0, colon + 2);
    accent = title.slice(colon + 2);
  } else {
    const words = title.trim().split(/\s+/);
    accent = words.pop() ?? "";
    head = words.length ? words.join(" ") + " " : "";
  }
  return (
    <>
      {head}
      <span className="accent-serif">{accent}</span>
    </>
  );
}

export function PostHeader({ post }: { post: BlogPost }) {
  return (
    <header className="pt-24 pb-10 md:pt-32 md:pb-12">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 motion-reduce:!opacity-100 motion-reduce:!transform-none">
        <nav aria-label="Caminho da página" className="mb-8">
          <ol className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-white/55">
            <li><Link href="/" className="hover:text-white">Início</Link></li>
            <li><span aria-hidden="true" className="mr-3">›</span><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li aria-current="page"><span aria-hidden="true" className="mr-3">›</span>{post.title}</li>
          </ol>
        </nav>
        <PostMeta post={post} />
        <h1 id="post-title" className="mt-4 max-w-5xl text-balance font-serif text-[2.5rem] leading-[1.06] text-white sm:text-5xl lg:text-6xl">
          <AccentTitle title={post.title} />
        </h1>
        <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-white/70">{post.description}</p>
        <div className="mt-8 md:mt-12">
          <PostCover post={post} variant="hero" priority />
        </div>
      </Reveal>
    </header>
  );
}
