import Image from "next/image";
import { useId } from "react";
import type { BlogPost } from "@/lib/blog";

type CoverPost = Pick<BlogPost, "slug" | "title" | "category"> & {
  image?: string | null;
  imageAlt?: string;
};

const sizes = {
  card: "(min-width: 1280px) 376px, (min-width: 1024px) calc(33vw - 64px), (min-width: 768px) calc(50vw - 60px), calc(100vw - 82px)",
  featured: "(min-width: 1280px) 560px, (min-width: 1024px) calc(50vw - 80px), calc(100vw - 82px)",
  feed: "(min-width: 1024px) 700px, calc(100vw - 82px)",
  side: "(min-width: 1024px) 276px, calc(100vw - 82px)",
  hero: "(min-width: 1088px) 1024px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)",
};

function BrandCover({ post }: { post: CoverPost }) {
  const gradient = useId();
  let seed = 0;
  for (const char of post.slug) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) >>> 0;
  const points = [80, 210, 340, 470, 600, 720].map((x, index) => ({
    x,
    y: 318 - index * 31 + ((seed >>> (index * 5)) & 31) * 2,
  }));

  return (
    <div role="img" aria-label={`Ilustração de capa sobre ${post.category}`} className="absolute inset-0 bg-linear-to-br from-bg to-bg2">
      <div aria-hidden="true" className="absolute inset-0 bg-grid" />
      <svg aria-hidden="true" viewBox="0 0 800 450" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={gradient} x2="100%" y2="0%">
            <stop stopColor="#1d4ed8" />
            <stop offset=".55" stopColor="#3b7bff" />
            <stop offset="1" stopColor="#8db4ff" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${gradient})`}>
          <circle cx={540 + seed % 100} cy="192" r="142" opacity=".24" />
          <circle cx={540 + seed % 100} cy="192" r="117" opacity=".14" />
          <path d="M80 362H720M80 362V124" opacity=".25" />
          <polyline points={points.map(({ x, y }) => `${x},${y}`).join(" ")} strokeWidth="5" strokeLinejoin="round" />
          {points.map(({ x, y }) => <circle key={x} cx={x} cy={y} r="8" fill="#081024" strokeWidth="4" />)}
        </g>
      </svg>
      <span aria-hidden="true" className="absolute left-4 top-4 max-w-[85%] truncate rounded-full border border-[#6ea2ff]/35 bg-bg/90 px-3 py-1 text-xs font-medium text-[#cfe0ff]">
        {post.category}
      </span>
    </div>
  );
}

export function PostCover({ post, variant, priority = false }: {
  post: CoverPost;
  variant: keyof typeof sizes;
  priority?: boolean;
}) {
  const alt = post.imageAlt?.trim() || post.title;
  const image = post.image;

  return (
    <div className={`relative aspect-[16/9] w-full overflow-hidden border border-[#6ea2ff]/25 bg-bg2 ${variant === "hero" ? "max-w-5xl rounded-2xl shadow-[0_0_40px_-8px_rgba(59,123,255,0.45)]" : "rounded-xl"}`}>
      {!image ? <BrandCover post={post} /> : /^https:\/\//i.test(image) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} className="absolute inset-0 size-full object-cover" />
      ) : (
        <Image src={image} alt={alt} fill sizes={sizes[variant]} preload={priority} unoptimized={/\.svg(?:[?#]|$)/i.test(image)} className="object-cover" />
      )}
    </div>
  );
}
