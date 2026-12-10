import { GlowCard } from "@/components/ui/glow-card";
import { getFeaturedPosts } from "@/lib/blog";
import { SideItem } from "./feed-card";

export function BlogSidebar() {
  const posts = getFeaturedPosts(4);
  if (!posts.length) return null;
  return (
    <aside aria-labelledby="blog-destaques" className="lg:sticky lg:top-24 lg:self-start">
      <GlowCard hover={false} className="rounded-3xl border-[#6ea2ff]/30 shadow-[0_0_50px_-14px_rgba(59,123,255,0.55)]">
        <h2 id="blog-destaques" className="mb-5 font-serif text-2xl text-white">Destaques da <span className="accent-serif">semana</span></h2>
        <ul className="flex flex-col gap-6">
          {posts.map((post) => <SideItem key={post.slug} post={post} />)}
        </ul>
      </GlowCard>
    </aside>
  );
}
