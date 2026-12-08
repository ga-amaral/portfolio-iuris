# Como publicar um post (3 passos)

1. **Copie** `content/modelo/modelo-de-post.md` para `content/blog/` e renomeie com o endereço do post, só com letras minúsculas, números e hífens. Exemplo: `content/blog/como-gerar-leads-para-advogados.md` vira `/blog/como-gerar-leads-para-advogados`.
2. **Preencha** o topo (entre os `---`) e escreva o conteúdo. Coloque a imagem de capa em `public/blog/` e aponte em `image:` (ex.: `/blog/minha-capa.png`). Sem `image:`, o site gera uma capa da marca sozinho.
3. **Publique:** apague a linha `draft: true`, faça o commit e o push. A Vercel publica em alguns minutos.

Regras do topo: `title`, `description`, `date` (AAAA-MM-DD) e `category` são obrigatórios. `tags`, `image` e `imageAlt` são opcionais. `draft: true` esconde o post do site.

Atalho: `npm run novo-post -- "Título do post"` cria o arquivo já com o topo preenchido.

## Pedindo para uma IA escrever (Grok, ChatGPT etc.)

Cole o texto de `PROMPT-IA.md` no começo da conversa, informe o tema e peça o arquivo pronto e um prompt de imagem. Você só salva o resultado em `content/blog/` e a imagem em `public/blog/`.
