import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { BlogCta } from "@/components/blog/blog-cta";
import { PostHeader } from "@/components/blog/post-header";
import { PostTags } from "@/components/blog/post-card";
import { Reveal } from "@/components/ui/reveal";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { Markdown } from "@/lib/markdown";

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
    <div className="min-h-screen bg-[#05050A] text-white antialiased">
      <Header />
      <main id="main-content" className="pt-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <article aria-labelledby="post-title">
          <PostHeader post={post} />
          <Reveal className="mx-auto max-w-[calc(720px+2rem)] break-words px-4 motion-reduce:!opacity-100 motion-reduce:!transform-none">
            <Markdown content={post.content} />
            {post.tags.length > 0 && (
              <footer className="mt-10 border-t border-purple-400/20 pt-6">
                <PostTags tags={post.tags} />
              </footer>
            )}
          </Reveal>
        </article>
        <BlogCta showBack />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
