import "server-only";
import fs from "node:fs";
import path from "node:path";

export const SITE_URL = "https://iurismidia.com.br";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  image: string | null;
  imageAlt: string;
  readingMinutes: number;
  content: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const SLUG_RE = /^[a-z0-9-]+$/;
const REQUIRED = ["title", "description", "date", "category"] as const;

function parseFrontmatter(raw: string, file: string): { data: Record<string, string>; body: string } {
  const match = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`Post "${file}" sem frontmatter (--- ... ---).`);
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key) data[key] = value;
  }
  return { data, body: match[2].trim() };
}

function parseTags(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((t) => t.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function parseImage(value: string | undefined, file: string): string | null {
  if (!value) return null;
  if (/^\/(?!\/)[^\s]*$/.test(value) || /^https:\/\/[^\s]+$/.test(value)) return value;
  throw new Error(`Post "${file}": image deve começar com "/" (arquivo em public/) ou "https://".`);
}

function readPost(file: string): (BlogPost & { draft: boolean }) | null {
  const slug = file.replace(/\.md$/, "");
  if (!SLUG_RE.test(slug)) return null;
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, body } = parseFrontmatter(raw, file);
  for (const key of REQUIRED) {
    if (!data[key]) throw new Error(`Post "${file}": campo obrigatório "${key}" ausente no frontmatter.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    throw new Error(`Post "${file}": date deve estar no formato AAAA-MM-DD.`);
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    category: data.category,
    tags: parseTags(data.tags),
    image: parseImage(data.image, file),
    imageAlt: data.imageAlt || data.title,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    content: body,
    draft: data.draft === "true",
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .filter((p): p is BlogPost & { draft: boolean } => p !== null && !p.draft)
    .map(({ draft: _draft, ...post }) => post)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (!SLUG_RE.test(slug)) return null;
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} de ${MONTHS[m - 1]} de ${y}`;
}
