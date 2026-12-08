# Chaveiro Batel — novo site

Site estático (HTML + CSS + JS puro), sem build e sem dependências.
Tudo é servido da raiz do domínio `https://www.chaveirobatel.com.br/`.

## Estrutura

```
index.html              página única
favicon.svg             ícone do navegador
site.webmanifest        manifesto PWA
robots.txt / sitemap.xml
assets/
  estilo.css            tema carvão + âmbar
  site.js               ticker, abas de serviço, formulário, scrollspy
  fonts/                Archivo + Inter (self-hosted, woff2)
  img/                  logo e recortes das fotos (WebP)
```

## Publicar

Envie **todo o conteúdo da pasta** para a raiz pública do domínio
(`www`, `htdocs` ou `public_html` do host). Não há passo de build.

Requisitos de servidor: nenhuma configuração especial. Só Sirva `index.html`
na raiz e.enable compressão gzip/brotli para `.css`, `.js` e `.woff2`.

## Onde editar

| O quê | Onde |
| --- | --- |
| Telefone fixo `(41) 99107-1767` | `index.html` (links `tel:+5541991071767`) e `site.js` (constante `PHONE`) |
| WhatsApp `(41) 98901-7944` | `index.html` (links `https://wa.me/5541989017944`) e `site.js` (constante `WHATSAPP`) |
| Serviços e textos do seletor | `assets/site.js` (array `services`) |
| Opções do formulário | `index.html` (`<select id="job">`) |
| Cores | `assets/estilo.css`, bloco `:root` |
| Lista de bairros | `index.html`, seção `#bairros` |
| GA / Analytics | `index.html`, dentro do `<head>` |

## Observações

- As imagens em `assets/img/` são recortes com transparência já existentes do
  site atual, reaproveitados sem alteração. O fundo do hero é 100% CSS
  (gradientes + máscara de luz), sem peso de imagem.
- `assets/img/og.jpg` é um recorte real do próprio site usado como imagem de
  compartilhamento em redes sociais (1200x630).
- O cabeçalho `<meta property="og:image">` aponta para o caminho absoluto em
  `www.chaveirobatel.com.br`. Se o domínio mudar, ajuste nos dois lugares.
