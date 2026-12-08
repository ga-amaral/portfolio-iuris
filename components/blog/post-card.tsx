import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { formatDate, type BlogPost } from "@/lib/blog";
import { PostCover } from "./post-cover";

export function PostMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
      <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">{post.category}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{post.readingMinutes} min de leitura</span>
    </div>
  );
}

export function PostTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-purple-400/20 bg-purple-400/5 px-3 py-1 text-xs text-purple-200">{tag}</li>
      ))}
    </ul>
  );
}

export function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article className="h-full">
      <GlowCard variant={featured ? "elevated" : "default"} className="h-full motion-reduce:hover:translate-y-0">
        <div className={featured ? "grid h-full items-center gap-6 lg:grid-cols-2 lg:gap-8" : "flex h-full flex-col gap-4"}>
          <PostCover post={post} variant={featured ? "featured" : "card"} />
          <div className="flex flex-1 flex-col items-start gap-4">
          <PostMeta post={post} />
          <h3 className={featured ? "max-w-3xl font-display text-2xl font-bold md:text-4xl" : "font-display text-xl font-semibold"}>
            {post.title}
          </h3>
          <p className="max-w-2xl flex-1 leading-relaxed text-muted">{post.description}</p>
          <PostTags tags={post.tags} />
          <Button href={`/blog/${encodeURIComponent(post.slug)}`} variant="outline" size="sm" rightIcon={<ArrowRight className="size-4" />}>
            Ler artigo<span className="sr-only">: {post.title}</span>
          </Button>
          </div>
        </div>
      </GlowCard>
    </article>
  );
}
