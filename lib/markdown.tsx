import * as React from "react";
import { WhatsAppLink } from "@/components/whatsapp-link";

function safeHref(url: string): string | null {
  const u = url.trim();
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(u)) return u;
  return null;
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyPrefix}-${i++}`;
    if (tok.startsWith("`")) {
      nodes.push(
        <code key={key} className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-[#a9c6ff]">
          {tok.slice(1, -1)}
        </code>
      );
    } else if (tok.startsWith("**")) {
      nodes.push(<strong key={key} className="font-semibold text-white">{renderInline(tok.slice(2, -2), key)}</strong>);
    } else if (tok.startsWith("*")) {
      nodes.push(<em key={key}>{renderInline(tok.slice(1, -1), key)}</em>);
    } else {
      const lm = tok.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      const href = lm ? safeHref(lm[2]) : null;
      if (lm && href) {
        const external = /^https?:/i.test(href);
        const isWhatsApp = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href);
        const LinkTag: React.ElementType = isWhatsApp ? WhatsAppLink : "a";
        nodes.push(
          <LinkTag
            key={key}
            href={href}
            {...(isWhatsApp ? { linkLocation: "blog_conteudo" } : {})}
            className="text-[#6ea2ff] underline decoration-[#6ea2ff]/50 underline-offset-4 transition-colors hover:text-[#a9c6ff]"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {lm[1]}
          </LinkTag>
        );
      } else {
        nodes.push(lm ? lm[1] : tok);
      }
    }
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function Markdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const out: React.ReactNode[] = [];
  let i = 0;
  let k = 0;
  const heading = "font-serif font-normal tracking-normal text-white";

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      out.push(
        <pre key={k++} className="my-6 overflow-x-auto rounded-xl border border-[#6ea2ff]/20 bg-[#081024] p-4 text-sm text-slate-200">
          <code>{buf.join("\n")}</code>
        </pre>
      );
      continue;
    }

    const img = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (img) {
      const src = img[2];
      if (/^(\/(?!\/)|https:\/\/)/.test(src)) {
        out.push(
          <figure key={k++} className="my-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={img[1]}
              loading="lazy"
              decoding="async"
              className="w-full rounded-2xl border border-[#6ea2ff]/20 bg-[#081024]"
            />
            {img[1] && <figcaption className="mt-3 text-center text-sm text-muted">{img[1]}</figcaption>}
          </figure>
        );
      }
      i++;
      continue;
    }

    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const children = renderInline(h[2], `h${k}`);
      if (level === 3) out.push(<h3 key={k++} className={`${heading} mt-8 mb-3 text-2xl md:text-3xl`}>{children}</h3>);
      else out.push(<h2 key={k++} className={`${heading} mt-12 mb-4 text-3xl md:text-4xl`}>{children}</h2>);
      i++;
      continue;
    }

    if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      out.push(<hr key={k++} className="my-10 border-white/10" />);
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) buf.push(lines[i++].replace(/^>\s?/, ""));
      out.push(
        <blockquote key={k++} className="my-6 rounded-r-xl border-l-[3px] border-[#3b7bff] bg-[#3b7bff]/[0.08] py-4 pl-5 pr-4 font-serif text-xl italic leading-relaxed text-white/85 shadow-[inset_0_0_30px_-20px_rgba(59,123,255,0.8)]">
          {renderInline(buf.join(" "), `q${k}`)}
        </blockquote>
      );
      continue;
    }

    const ul = /^[-*]\s+/;
    const ol = /^\d+\.\s+/;
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line);
      const re = ordered ? ol : ul;
      const items: React.ReactNode[] = [];
      while (i < lines.length && re.test(lines[i])) {
        items.push(<li key={items.length}>{renderInline(lines[i].replace(re, ""), `l${k}-${items.length}`)}</li>);
        i++;
      }
      const cls = "my-5 space-y-2 pl-6 text-[#d5ddef] marker:text-[#6ea2ff] " + (ordered ? "list-decimal" : "list-disc");
      out.push(ordered ? <ol key={k++} className={cls}>{items}</ol> : <ul key={k++} className={cls}>{items}</ul>);
      continue;
    }

    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3}\s|```|>|[-*]\s|\d+\.\s|-{3,}$|!\[[^\]]*\]\([^)\s]+\)$)/.test(lines[i].trim())
    ) buf.push(lines[i++]);
    out.push(
      <p key={k++} className="my-5 text-[1.0625rem] leading-8 text-[#d5ddef] md:text-lg">
        {renderInline(buf.join(" "), `p${k}`)}
      </p>
    );
  }

  return <div className="blog-content">{out}</div>;
}
