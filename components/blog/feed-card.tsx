import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { formatDate, type BlogPost } from "@/lib/blog";
import { PostMeta } from "./post-card";
import { PostCover } from "./post-cover";

export function FeedCard({ post, priority = false }: { post: BlogPost; priority?: boolean }) {
  const href = `/blog/${encodeURIComponent(post.slug)}`;
  return (
    <article>
      <GlowCard className="rounded-3xl border-[#6ea2ff]/20 transition-all duration-300 hover:border-[#6ea2ff]/45 hover:shadow-[0_0_50px_-12px_rgba(59,123,255,0.6)] motion-reduce:hover:translate-y-0">
        <div className="flex flex-col gap-5">
          <Link href={href} tabIndex={-1} aria-hidden="true">
            <PostCover post={post} variant="feed" priority={priority} />
          </Link>
          <div className="flex flex-col items-start gap-3">
            <PostMeta post={post} />
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              <Link href={href} className="transition-colors hover:text-[#a9c6ff]">{post.title}</Link>
            </h3>
            <p className="leading-relaxed text-white/65">{post.description}</p>
            <Link href={href} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#6ea2ff] hover:text-white">
              Leia mais<ArrowRight className="size-4" aria-hidden="true" /><span className="sr-only">: {post.title}</span>
            </Link>
          </div>
        </div>
      </GlowCard>
    </article>
  );
}

export function SideItem({ post }: { post: BlogPost }) {
  return (
    <li>
      <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="group flex flex-col gap-3">
        <PostCover post={post} variant="side" />
        <span className="font-display text-base font-semibold leading-snug transition-colors group-hover:text-[#a9c6ff]">{post.title}</span>
        <time dateTime={post.date} className="text-xs text-white/50">{formatDate(post.date)}</time>
      </Link>
    </li>
  );
}
