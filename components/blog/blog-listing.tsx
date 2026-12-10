import Header from "@/components/header";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { GlowCard } from "@/components/ui/glow-card";
import { getPageCount, getPostsPage } from "@/lib/blog";
import { BlogHero } from "./blog-hero";
import { BlogCta } from "./blog-cta";
import { BlogSidebar } from "./blog-sidebar";
import { FeedCard } from "./feed-card";
import { Pagination } from "./pagination";
import { BlogBackground } from "./blog-background";

export function BlogListing({ page }: { page: number }) {
  const posts = getPostsPage(page);
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-bg text-white antialiased">
      <BlogBackground idPrefix="blog-" />
      <Header />
      <main id="main-content" className="pt-16">
        <BlogHero />
        <section aria-labelledby="blog-posts" className="pb-12 md:pb-20 lg:pb-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
            <div>
              <h2 id="blog-posts" className="mb-6 font-serif text-3xl text-white md:text-4xl">
                {page === 1 ? "Últimas publicações" : `Publicações · página ${page}`}
              </h2>
              {posts.length ? (
                <ul className="flex flex-col gap-6">
                  {posts.map((post, i) => <li key={post.slug}><FeedCard post={post} priority={page === 1 && i === 0} /></li>)}
                </ul>
              ) : (
                <GlowCard hover={false}><p className="text-muted">Ainda não há artigos publicados.</p></GlowCard>
              )}
              <Pagination current={page} total={getPageCount()} />
            </div>
            <BlogSidebar />
          </div>
        </section>
        <BlogCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
