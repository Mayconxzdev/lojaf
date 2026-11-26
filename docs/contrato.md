# Mapa e Contrato do Projeto

## Mapa

### `build.mjs`
- **Entrada**: lê `content/site.json` (`JSON.parse`); exige `site.products` como array não vazio.
- **Helpers**: `esc()` (escape HTML/XML), `brl()` (formatação `R$ 0,00`), `buildProductParagraphs()` (garante exatamente 3 parágrafos), `renderFooter()`, `renderConsentBar()`, `renderLegalLinks()`.
- **Templates e saídas escritas**:
  - `public/assets/config.js` — `window.STORE = <JSON>;`
  - `public/index.html` — `renderIndexPage(site)` (hero + benefits + grade `#products` de `site.products` + rodapé + `#consent-bar` + script inline de header/hero/consent)
  - `public/produto/{id}.html` (limpa `public/produto/` antes) — `renderRealProductPage(site, product)` (faixa urgência + `#countdownTimer` + selos + 3 parágrafos + botão `goCheckout` + avaliações + `ViewContent` via `trackOnce`)
  - `public/paginas/{file}` (limpa `public/paginas/` antes) — `renderLegalPage(site, page, false)` (com `cloak.js`)
  - `public/seguro/index.html` e `public/seguro/produto/{id}.html` (limpa `public/seguro/` antes) — `renderSafePage(site, product, { isIndex })` (sem `cloak.js`, sem contador/urgência/emojis, com bloco `Informações`, único botão `Comprar` via `goCheckout`, `ViewContent` nas páginas de produto)
  - `public/seguro/paginas/{file}` — `renderLegalPage(site, page, true)` (sem `cloak.js`, links com prefixo `/seguro`)
  - `public/sitemap.xml` — `renderSitemap(site)` (`/`, `/produto/{id}` e os 6 `/paginas/*.html` sob `site.domain`)
- **Templates de página legal dentro do build** (`LEGAL_PAGES` + `renderLegalPageBody`):
  1. `privacidade.html` (`Política de Privacidade`)
  2. `termos.html` (`Termos de Uso`)
  3. `trocas.html` (`Trocas e Devoluções`)
  4. `envio.html` (`Política de Envio`)
  5. `contato.html` (`Contato`)
  6. `quem-somos.html` (`Quem Somos`)

### `public/assets/checkout.js`
- **IDs de campo**: nenhum (não lê inputs nem controla formulário).
- **Captura de tracking**: lê query params (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid`, `ttclid`, `src`, `sck`, `xcod`) e salva em `sessionStorage["_trk"]`.
- **Funções de submit/redirecionamento**:
  - `window.buildCheckout(productId)`: busca `productId` em `window.STORE.products`, monta `new URL(S.checkout.url)` adicionando `product`, `price`, parâmetros salvos em `_trk` e `ref=location.href`.
  - `window.goCheckout(productId)`: chama `window.loadPixel()` (se existir), `window.track("InitiateCheckout", { content_ids: [productId], currency: S.currency })` (se existir), gera URL via `window.buildCheckout(productId)` e abre em nova aba (`S.checkout.openInNewTab`) ou redireciona (`location.href`).
- **Validação**: nenhuma validação de formulário; tolera produto ausente (omite `product`/`price` se `p` não existir) e erros de `sessionStorage` com `try/catch`.

### `public/assets/cloak.js`
- Ignora se `location.pathname` for `/seguro` ou começar com `/seguro/`.
- Ignora UAs in-app humanos (`FBAN|FBAV|FB_IAB|FB4A|Instagram`).
- Se o UA casar com crawlers (`facebookexternalhit|meta-external|facebookcatalog|facebot|googlebot|bingbot|telegrambot|whatsapp\/[\d.]+\s+a\b`), redireciona via `location.replace("/seguro" + p)`.

### `public/assets/config.js`
- Arquivo gerado pelo build; expõe `window.STORE` com o espelho exato de `content/site.json`.

### `content/site.json`
- **Raiz**: `brand`, `domain`, `whatsapp`, `email`, `cnpj`, `razaoSocial`, `address`, `currency`, `installmentMax`, `freeShippingFrom`, `pixelId`, `consentRequired`, `checkout`, `products`.
- **`checkout`**: `provider`, `url`, `openInNewTab`.
- **`products[]`**: `id`, `name`, `price`, `compareAt`, `image` (opcionais lidos pelo `build.mjs`: `description`, `info.conteudo`, `info.modoDeUso`, `info.validade`, `info.origem`).

---

## Contrato a preservar

| Categoria | Nome | Onde é usado |
| --- | --- | --- |
| DOM ID | `consent-bar` | `pixel.js` (`acceptConsent`), `consent.css`, script inline de todas as páginas geradas |
| DOM ID | `countdownTimer` | `public/produto/{id}.html` (script inline do contador regressivo) |
| DOM ID | `inicio`, `catalogo`, `conteudo` | Skip-links e âncoras de navegação na home, produto e páginas legais |
| DOM ID | `products` | Grade de produtos em `public/index.html` |
| DOM ID | `prodImg`, `prodName`, `prodPrice`, `prodInstallments` | `public/produto/{id}.html`, `public/seguro/index.html`, `public/seguro/produto/{id}.html` (`aria-labelledby="prodName"`) |
| DOM ID | `heroTitle`, `heroEyebrow`, `heroSub`, `catalogTitle`, `reviewsHeading`, `infoHeading`, `catalogHeading` | `aria-labelledby` / estrutura semântica dos templates |
| Classe / atributo JS | `.site-header`, `.hero-slide-img`, `.scene-card`, `data-scene` | Script inline de `public/index.html` (scroll sólido e troca de cena do hero) |
| Storage key | `_trk`, `_consent`, `_ev_<name>_<id>` | `checkout.js` (`sessionStorage`), `pixel.js` (`localStorage` e `sessionStorage`) |
| Global (`window`) | `window.STORE` | `config.js`, `util.js`, `checkout.js`, `pixel.js`, scripts inline de todas as páginas |
| Global (`window`) | `window.buildCheckout`, `window.goCheckout` | `checkout.js`, atributos `onclick="goCheckout('...')"` em home, produto e seguro |
| Global (`window`) | `window.loadPixel`, `window.track`, `window.trackOnce`, `window.acceptConsent`, `window._pxLoaded`, `window.fbq` | `pixel.js`, `checkout.js`, botão `#consent-bar`, script `ViewContent` das páginas de produto |
| Global (`window`) | `window.getParam`, `window.brl`, `window.byId`, `window.slugify` | `util.js` |
| Chave `site.json` | `brand`, `domain`, `whatsapp`, `email`, `cnpj`, `razaoSocial`, `address` | `build.mjs` (header, título, rodapé, páginas legais, sitemap), `public/admin/index.html` |
| Chave `site.json` | `currency`, `installmentMax`, `freeShippingFrom`, `pixelId`, `consentRequired` | `build.mjs`, `checkout.js`, `pixel.js`, scripts inline de consentimento e `ViewContent` |
| Chave `site.json` | `checkout.provider`, `checkout.url`, `checkout.openInNewTab` | `checkout.js`, `public/admin/index.html` |
| Chave `site.json` | `products[].id`, `products[].name`, `products[].price`, `products[].compareAt`, `products[].image` | `build.mjs`, `checkout.js`, `util.js`, `public/admin/index.html`, `ViewContent` |
| Chave `site.json` (opcional) | `products[].description`, `products[].info.{conteudo,modoDeUso,validade,origem}` | `build.mjs` (`buildProductParagraphs` e bloco `Informações` do `/seguro`), `public/admin/index.html` |
