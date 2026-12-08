import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogCta } from "@/components/blog/blog-cta";
import { PostCard } from "@/components/blog/post-card";
import { GlowCard } from "@/components/ui/glow-card";
import { Reveal } from "@/components/ui/reveal";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Iuris Midia",
  description: "Estratégia, tracking e automação na prática para transformar leads em clientes.",
  alternates: { canonical: "https://iurismidia.com.br/blog" },
};

export default async function BlogPage() {
  const [featured, ...posts] = await getAllPosts();

  return (
    <div className="min-h-screen bg-[#05050A] text-white antialiased">
      <Header />
      <main id="main-content" className="pt-16">
        <BlogHero />
        <section aria-labelledby="blog-posts" className="py-12 md:py-20 lg:py-28">
          <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 motion-reduce:!opacity-100 motion-reduce:!transform-none">
            <h2 id="blog-posts" className="mb-6 font-display text-2xl font-bold md:mb-8 md:text-3xl">
              {featured ? "Publicação mais recente" : "Publicações"}
            </h2>
            {featured ? <PostCard post={featured} featured /> : (
              <GlowCard hover={false}>
                <p className="text-muted">Ainda não há artigos publicados.</p>
              </GlowCard>
            )}
            {posts.length > 0 && (
              <>
                <h2 className="mb-6 mt-12 font-display text-2xl font-bold md:text-3xl">Mais artigos</h2>
                <ul className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => <li key={post.slug}><PostCard post={post} /></li>)}
                </ul>
              </>
            )}
          </Reveal>
        </section>
        <BlogCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
