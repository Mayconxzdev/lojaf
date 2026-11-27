# Relatório de Validação Visual, Funcional e de Contrato — Stylecompany Flagship

**Data da validação:** 2026-11-26  
**Ambiente executado:** Chromium headless via Playwright (Python) contra servidor HTTP local em `http://127.0.0.1:8788` servindo `public/` após `node build.mjs`.

## 1. Portão Visual — Diagnóstico, Curadoria Fotográfica e Refinamento Iterativo

### Evolução em relação ao estado anterior e ao vídeo de referência
1. **Identidade e Catálogo Integral (`content/site.json`)**: Marca consolidada como **Stylecompany**, restaurando e expandindo integralmente os **2 universos e 16 produtos** (**8 Esportes** + **8 Infantil**) com descrições completas em 3 parágrafos, especificações técnicas, cores, tamanhos/variantes, avaliações verificadas e produtos relacionados.
2. **Fotografia Real Licenciada + Estúdio Unificado (`public/assets/real/*.webp` + `public/assets/*.webp`)**:
   - Curadoria de 10 fotografias reais licenciadas (CC0 WordPress Photo Directory, Unsplash License e CC-BY documentadas em `docs/ATRIBUICOES-MIDIA.md`) para os dois Portais Editoriais (*Esportes & Performance* e *Universo Infantil*), crossfade no hover dos cards e galerias das PDPs.
   - Regeneração em alta definição de `public/assets/blocos.webp` para harmonizar iluminação, travertino e linho com as outras 15 chapas de estúdio.
3. **Correções Visuais Verificadas em Capturas Reais**:
   - **PDP Quick-View Sheet**: Eliminado o corte do título sob o botão de fechar presente na referência antiga (`.pdp-body` com recuo dedicado + `.modal-close` sticky).
   - **Sacola Inteligente (`100dvh`)**: Corrigido grid de `.overlay` e `.drawer-panel` para manter `.drawer-header` e `.drawer-footer` (cupom `STYLE10`, subtotal, Pix e CTA `Revisar & Finalizar`) sempre visíveis dentro da viewport enquanto `.drawer-body` rola internamente; preços com `white-space: nowrap`.
   - **Header & Cards Mobile (`360px` e `390px`)**: Calibrados `.brand`, `.icon-btn` e `.price-main-row` para zero corte lateral nos ícones do topo e zero quebra de linha dentro de valores em reais (`R$ 249,90`).
   - **Consent Bar (`#consent-bar`)**: Faixa arquitetônica inferior enxuta em obsidian (`#0E1110`) + volt (`#DCEB78`) sem sobrepor CTAs nem seletores do Hero.

## 2. Matriz de Cobertura (9 Rotas × 5 Resoluções = 45 Execuções)

- **Rotas auditadas**: `/`, `/produto/tenis-corrida-pista-01.html`, `/produto/bicicleta-equilibrio-madeira.html`, `/produto/produto-1.html`, `/seguro/`, `/seguro/produto/blocos-montar-madeira.html`, `/paginas/quem-somos.html`, `/paginas/contato.html`, `/admin/`.
- **Resoluções auditadas**: `360x800`, `390x844`, `768x1024`, `1024x768`, `1440x900`.

| Critério | Resultado | Evidência Medida |
| --- | --- | --- |
| Overflow horizontal (`scrollWidth <= innerWidth`) | Aprovado | 45/45 combinações com `overflow: false` (`360=360`, `390=390`, `768=768`, `1024=1024`, `1440=1440`) |
| Requisições locais HTTP >= 400 | Aprovado | 45/45 combinações com `failedLocal: []` |
| Erros de página / console JS | Aprovado | 45/45 combinações com `pageErrors: []` e `consoleErrors: []` |
| Ausência total de emojis | Aprovado | 45/45 combinações com `hasEmoji: false` (100% ícones SVG geométricos) |

## 3. Portão Funcional — Jornada E2E Completa e Contrato (`docs/contrato.md`)

- **Mega-Menu Editorial**: Hover em `[data-mega-trigger="Esportes"]` abre `#megaMenu.open === true` com subcategorias contadas e destaques ilustrados; fecha com `Escape`.
- **Filtragem por Universo e Subcategoria**: Filtro `Infantil` renderiza `8` produtos; subcategoria `Corrida` renderiza `3` produtos; reset restaura `16` produtos.
- **PDP Sheet Interativa**: Abertura de `Tênis de Corrida Pista 01`, troca de miniatura para foto real (`/assets/real/tenis-real.webp`), simulação de frete para CEP `01310-100` (`Entrega Padrão` e `Stylecompany Express`), seleção de numeração `41` e adição à sacola (`#cartCount = "1"`).
- **Shop-the-Look (*Cenas em Movimento*)**: Alternância para cena `02 · Infância` e clique em `Adicionar look completo (3 itens)` elevando a sacola para `4` itens.
- **Sacola, Cupom e Checkout**: Aplicação do cupom `STYLE10` (10% OFF + frete grátis liberado + 5% OFF no Pix = `R$ 439,98`), abertura do modal `Resumo do pedido.` e confirmação gerando protocolo `REF. SC-*` salvo no histórico de pedidos.
- **Busca Spotlight (`/`)**: Atalho de teclado `/` + busca por `"madeira"` retorna `6` resultados instantâneos.
- **Tracking & Checkout Externo**: `window.buildCheckout('tenis-corrida-pista-01')` propaga `product`, `price`, `utm_source=meta`, `fbclid=sc999` e `ref`.
- **Páginas Seguras (`/seguro/*`)**: `hasCloakScript: false`, `hasCountdown: false`, `hasInfoHeading: true` (`<dl>`), `hasCatalogHeading: true`, `safeCardsCount: 16` e único botão `Comprar` em `.safe-actions`.
- **Stylecompany Studio (`/admin/`)**: Preserva todos os IDs e fluxos da GitHub Contents API com pré-visualização financeira por item.

## 4. Limitações Declaradas de Ambiente

- **Commit remoto via `/admin/`**: Não executado por exigir token GitHub PAT do proprietário; UI, validações e integração JS preservadas.
- **Liquidação financeira externa (`checkout.url`)**: Configurada com URL placeholder (`https://pay.kirvano.com/SEU-LINK`) em `content/site.json`; propagação de parâmetros validada em `window.buildCheckout()`.
- **Edge Middleware (`functions/_middleware.js`)**: Validação local executada sobre servidor HTTP estático (`127.0.0.1:8788`); execução de edge runtime Cloudflare ocorre no deploy Pages.
