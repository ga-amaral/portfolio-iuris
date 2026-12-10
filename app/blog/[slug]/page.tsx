import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { BlogCta } from "@/components/blog/blog-cta";
import { PostHeader } from "@/components/blog/post-header";
import { PostTags } from "@/components/blog/post-card";
import { Reveal } from "@/components/ui/reveal";
import { BlogSidebar } from "@/components/blog/blog-sidebar";
import { FeedCard } from "@/components/blog/feed-card";
import { getAllSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { Markdown } from "@/lib/markdown";
import { BlogBackground } from "@/components/blog/blog-background";

type Props = { params: Promise<{ slug: string }> };

// Rota bloqueante: o slug é validado antes de enviar a resposta, então slugs inexistentes devolvem 404 de verdade.
export const instant = false;

function postUrl(slug: string) {
  return `https://iurismidia.com.br/blog/${encodeURIComponent(slug)}`;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  // Cache Components requires a sample even before the first post is published.
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const url = postUrl(post.slug);
  return {
    title: `${post.title} | Iuris Midia`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, 2);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: postUrl(post.slug),
    articleSection: post.category,
    keywords: post.tags,
    publisher: { "@type": "Organization", name: "Iuris Midia", url: "https://iurismidia.com.br" },
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-bg text-white antialiased">
      <BlogBackground idPrefix="post-" />
      <Header />
      <main id="main-content" className="pt-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <article aria-labelledby="post-title">
          <PostHeader post={post} />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
            <Reveal className="min-w-0 max-w-[720px] break-words motion-reduce:!opacity-100 motion-reduce:!transform-none">
              <Markdown content={post.content} />
              {post.tags.length > 0 && (
                <footer className="mt-10 border-t border-[#6ea2ff]/20 pt-6">
                  <PostTags tags={post.tags} />
                </footer>
              )}
            </Reveal>
            <BlogSidebar />
          </div>
        </article>
        {related.length > 0 && (
          <section aria-labelledby="leia-tambem" className="py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 id="leia-tambem" className="mb-6 font-serif text-3xl text-white md:text-4xl">Leia também</h2>
              <ul className="grid gap-6 md:grid-cols-2">
                {related.map((p) => <li key={p.slug}><FeedCard post={p} /></li>)}
              </ul>
            </div>
          </section>
        )}
        <BlogCta showBack />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
