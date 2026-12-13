# Eduardo Gaier | Mapper & Spriter OTServ

Página estática de portfólio para publicar no GitHub Pages, Cloudflare Pages ou outro host simples.

## Conteúdo

- Apresentação de Eduardo Gaier como mapper e spriter para OTServ.
- Menu para trabalhos, página de RME e ferramentas, e contato.
- Galeria única com todas as imagens da raiz de `images`, setas de navegação e visualização ampliada.
- Dois vídeos na página inicial, com setas para alternar entre eles.
- Contador discreto de visitas no rodapé de todas as páginas, usando Visitor Badge.
- Página `rme.html` com vitrine horizontal das imagens do RME personalizado.
- Contatos por email e WhatsApp.

## Como publicar no Cloudflare Pages

1. Envie este repositório para o GitHub.
2. No Cloudflare Pages, clique em **Create a project**.
3. Conecte o repositório do GitHub.
4. Use estas configurações:
   - **Framework preset:** None
   - **Build command:** deixe vazio
   - **Build output directory:** `/`
5. Publique.

## Personalização rápida

- Edite `index.html` para trocar textos e contatos.
- Edite `rme.html` para trocar textos e imagens da página de venda do RME.
- Edite `styles.css` para mudar cores e aparência.
- Coloque ou remova imagens diretamente na raiz de `images` e execute `node scripts/sync-gallery.mjs` antes de publicar. O script ignora subpastas e atualiza a galeria no `index.html`.
- Coloque imagens do RME em `images/rme`.
