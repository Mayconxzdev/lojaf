# DESIGN.md — Stylecompany Flagship Commerce System

## 1. Intenção e Direção Artística
- **Marca e Identidade**: **Stylecompany** — Flagship autoral de curadoria dupla (*Esportes & Performance* + *Universo Infantil*), unindo performance atlética contemporânea e brinquedos/mobilidade infantil táteis em madeira reflorestada, linho e cortiça.
- **Assinatura visual**: *Editorial Atlético & Tátil* — papel mineral quente (`#F5F2EC`) em contraste com superfícies obsidian (`#0E1110`) e verde pinho profundo (`#162E22`), tipografia serifada de alta tensão (`Instrument Serif`) combinada com grotesca funcional (`Plus Jakarta Sans`) e dados técnicos em monoespaço (`IBM Plex Mono`).
- **Regra central**: Fotografia real e de estúdio em grande escala, alinhamento rigoroso, espaço negativo e linhas hairline (`1px`) organizam a leitura antes de qualquer caixa ou sombra pesada. Zero emojis decorativos; 100% iconografia SVG geométrica uniforme (`stroke-width: 1.6`).

## 2. Fotografia Real & Direção de Estúdio (16 Produtos + 2 Universos)
- **Portais Editoriais Duplos**: Fotografias reais licenciadas de pista de atletismo (`portal-esportes.webp`) e ponte infantil em madeira (`portal-infantil.webp`), com subcategorias diretas e filtro imediato.
- **Acervo Completo (16 Produtos)**:
  - **Esportes (8 itens)**: Tênis de Corrida Pista 01, Bola de Futebol Campo Clássica, Par de Halteres Hexagonais Pro, Bola de Basquete Quadra Grip, Garrafa Térmica Inox 750 ml, Tapete de Yoga & Mobilidade Cortiça, Boné Running Aero Ultraleve, Corda de Pular Speed Alumínio.
  - **Infantil (8 itens)**: Blocos de Montar em Madeira, Mochila Infantil Lona Arco-Íris, Boneca de Linho Artesanal, Raposa de Pelúcia Bouclé, Bicicleta de Equilíbrio em Madeira, Patinete Infantil Dobrável 3 Rodas, Arcos & Montanhas Montessori, Kit Lancheira & Cantil Infantil.
- **Crossfade Estúdio → Uso Real**: Cards de produto com troca suave no hover entre chapa de estúdio mineral e fotografia real em uso, além de galerias multi-foto nas PDPs rápidas e estáticas. Licenças documentadas em `docs/ATRIBUICOES-MIDIA.md`.

## 3. Paleta Semântica e Contraste
| Token | Hex / Valor | Papel | Contraste |
| --- | --- | --- | --- |
| `--bg-canvas` | `#F5F2EC` | Fundo editorial principal | Base clara |
| `--bg-surface` | `#ECE7DE` | Superfície secundária e fundos de mídia | > 1.1:1 vs canvas |
| `--bg-elevated` | `#FBF9F5` | Painéis, drawers, mega-menu e modais | Superfície limpa |
| `--bg-obsidian` | `#0E1110` | Hero, footer, consent strip e Stylecompany Studio (`/admin/`) | Base escura |
| `--bg-pine-dark` | `#101F18` | Faixa operacional de benefícios | Superfície escura |
| `--ink-primary` | `#121513` | Texto principal sobre claro | ~17.4:1 em `#F5F2EC` |
| `--ink-secondary` | `#4B534D` | Corpo secundário e descrições | ~7.1:1 em `#F5F2EC` |
| `--ink-tertiary` | `#646D66` | Metadados, rótulos mono | ~4.8:1 em `#F5F2EC` |
| `--ink-on-dark` | `#F5F2EC` | Texto principal sobre obsidian | ~17.4:1 em `#0E1110` |
| `--accent-pine` | `#162E22` | CTA primário em fundo claro e estados ativos | > 13:1 com `#F5F2EC` |
| `--accent-volt` | `#DCEB78` | CTA de destaque sobre hero escuro / consent / newsletter | ~13.8:1 com `#121513` |
| `--accent-clay` | `#C84B2F` | Marca, estrelas de avaliação, foco visível e badges de oferta | ~4.6:1 em `#F5F2EC` |
| `--accent-clay-deep` | `#9E341D` | Rótulos de destaque sobre fundo claro | > 6.4:1 em `#FBF9F5` |

## 4. Tipografia e Escala
- **Display**: `'Instrument Serif', Georgia, serif` — títulos hero (`clamp(2.85rem, 6.1vw, 5.5rem)`), cabeçalhos editoriais e títulos de PDP.
- **UI & Corpo**: `'Plus Jakarta Sans', system-ui, sans-serif` — navegação, descrições longas (`max-width: 68ch`), botões e formulários.
- **Dados & Técnica**: `'IBM Plex Mono', monospace` — preços em `tabular-nums`, contagem regressiva `#countdownTimer`, simulador de CEP, SKUs e CNPJ.

## 5. Arquitetura Interativa, Motion e Responsividade
- **Header & Mega-Menu**: Transparente sobre o hero e sólido (`backdrop-filter: blur(18px)`) após scroll ou abertura do Mega-Menu de 3 colunas (`Esportes` / `Infantil`); drawer mobile dedicado em `<= 960px`.
- **Jornada Completa (`public/assets/flagship.js`)**: Busca Spotlight (`/`), Favoritos persistentes, Quick-Add por tamanho/variante no card, PDP Sheet com zoom interativo + simulador de CEP + guia de medidas, Lookbook interativo (*Cenas em Movimento*) com hotspots pulsantes, Sacola inteligente (`100dvh` com lista rolável e rodapé fixo, barra de frete grátis acima de R$ 250, cupons `STYLE10` / `MOVA10`, cross-sell) e Checkout integrado / externo (`window.buildCheckout`).
- **Motion Coreografado**: GSAP + ScrollTrigger + Lenis empacotados localmente em `public/assets/vendor/` (zero dependência de CDN externo para scripts), com respeito integral a `prefers-reduced-motion: reduce`.
- **Breakpoints validados**: `360px`, `390px`, `768px`, `1024px`, `1440px` em 9 rotas (45 combinações).
