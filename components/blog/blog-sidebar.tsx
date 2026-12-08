import { GlowCard } from "@/components/ui/glow-card";
import { getFeaturedPosts } from "@/lib/blog";
import { SideItem } from "./feed-card";

export function BlogSidebar() {
  const posts = getFeaturedPosts(4);
  if (!posts.length) return null;
  return (
    <aside aria-labelledby="blog-destaques" className="lg:sticky lg:top-24 lg:self-start">
      <GlowCard hover={false}>
        <h2 id="blog-destaques" className="mb-5 font-display text-xl font-bold">Destaques da semana</h2>
        <ul className="flex flex-col gap-6">
          {posts.map((post) => <SideItem key={post.slug} post={post} />)}
        </ul>
      </GlowCard>
    </aside>
  );
}
