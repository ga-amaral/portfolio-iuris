import fs from "node:fs";
import path from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Uso: npm run novo-post -- "Título do post"');
  process.exit(1);
}

const slug = title
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const dir = path.join(process.cwd(), "content", "blog");
const file = path.join(dir, `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`Já existe: ${file}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(
  file,
  `---\ntitle: ${title}\ndescription: Resumo curto do post (aparece na listagem e no Google).\ndate: ${today}\ncategory: Estratégia\ntags: [tag1, tag2]\ndraft: true\n---\n\nEscreva o conteúdo aqui. Remova a linha "draft: true" para publicar.\n`
);
console.log(`Criado: content/blog/${slug}.md`);
