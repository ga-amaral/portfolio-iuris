import Link from "next/link";
import { GradientText } from "@/components/ui/gradient-text";
import { Reveal } from "@/components/ui/reveal";
import type { BlogPost } from "@/lib/blog";
import { PostMeta } from "./post-card";
import { PostCover } from "./post-cover";

export function PostHeader({ post }: { post: BlogPost }) {
  return (
    <header className="py-12 md:py-20 lg:py-28">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 motion-reduce:!opacity-100 motion-reduce:!transform-none">
        <nav aria-label="Caminho da página" className="mb-8">
          <ol className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted">
            <li><Link href="/" className="hover:text-white">Início</Link></li>
            <li><span aria-hidden="true" className="mr-3">›</span><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li aria-current="page"><span aria-hidden="true" className="mr-3">›</span>{post.title}</li>
          </ol>
        </nav>
        <PostMeta post={post} />
        <h1 id="post-title" className="mt-4 max-w-4xl text-balance font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          <GradientText from="var(--color-fg)" via="var(--color-fg)" to="#c084fc">{post.title}</GradientText>
        </h1>
        <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-muted">{post.description}</p>
        <div className="mt-8 md:mt-12">
          <PostCover post={post} variant="hero" priority />
        </div>
      </Reveal>
    </header>
  );
}
