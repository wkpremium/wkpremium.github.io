# WKpremium — Site oficial

Site estático (HTML, CSS e JavaScript puro), pronto para o GitHub Pages.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (ex.: `wkpremium`).
2. Envie **todo o conteúdo desta pasta** para a raiz do repositório (Add file → Upload files).
3. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)` e salve.
4. Em 1–2 minutos o site fica no ar em `https://SEU-USUARIO.github.io/wkpremium/`.

## Onde alterar as coisas
| O quê | Arquivo |
|---|---|
| Produtos, nomes, descrições, fotos e **preços** | `js/catalogo.js` |
| WhatsApp, Instagram, endereço, horário, slogan | `js/config.js` |
| Cores, fontes e visual | `css/style.css` (variáveis no topo) |
| Textos da página inicial | `index.html` |

### Colocar um preço
Em `js/catalogo.js`, troque `preco: null` pelo valor (ex.: `preco: 270`).
Produtos com `preco: null` mostram “Consulte pelo WhatsApp” e não entram no subtotal da sacola.

> Os 43 preços recebidos vieram numerados de 1 a 43, sem indicação de qual foto corresponde a cada número.
> Por isso nenhum preço foi associado automaticamente. Basta preencher cada um quando a correspondência for confirmada.

### Adicionar fotos novas
Salve as imagens em `img/produtos/` em `.webp` (uma versão de ~960 px de largura e outra de ~480 px com final `-sm`)
e liste o nome (sem extensão) no campo `fotos` do produto.

## Estrutura
```
index.html        Página inicial (banner, categorias, vitrine, marca, Instagram/WhatsApp)
catalogo.html     Catálogo com busca, filtros por categoria e ordenação
produto.html      Detalhe do produto (?id=...), galeria com zoom, quantidade, sacola e WhatsApp
404.html          Página não encontrada
css/style.css     Estilos (mobile-first)
js/config.js      Dados da marca
js/catalogo.js    Catálogo central
js/app.js         Cabeçalho, menu, busca, sacola (localStorage), rodapé
js/paginas.js     Lógica de cada página
img/              Fotos otimizadas e logomarca
```

Desenvolvido por **Code By F.**
