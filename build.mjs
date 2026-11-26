import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT_PATH = path.join(ROOT, "content", "site.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const CONFIG_OUT = path.join(PUBLIC_DIR, "assets", "config.js");
const INDEX_OUT = path.join(PUBLIC_DIR, "index.html");
const PRODUTO_DIR = path.join(PUBLIC_DIR, "produto");
const PAGINAS_DIR = path.join(PUBLIC_DIR, "paginas");
const SEGURO_DIR = path.join(PUBLIC_DIR, "seguro");
const SEGURO_PROD_DIR = path.join(SEGURO_DIR, "produto");
const SEGURO_PAGINAS_DIR = path.join(SEGURO_DIR, "paginas");
const SITEMAP_OUT = path.join(PUBLIC_DIR, "sitemap.xml");

const LEGAL_PAGES = [
  { file: "privacidade.html", href: "/paginas/privacidade.html", label: "Privacidade", title: "Política de Privacidade" },
  { file: "termos.html", href: "/paginas/termos.html", label: "Termos", title: "Termos de Uso" },
  { file: "trocas.html", href: "/paginas/trocas.html", label: "Trocas e Devoluções", title: "Trocas e Devoluções" },
  { file: "envio.html", href: "/paginas/envio.html", label: "Envio", title: "Política de Envio" },
  { file: "contato.html", href: "/paginas/contato.html", label: "Contato", title: "Contato" },
  { file: "quem-somos.html", href: "/paginas/quem-somos.html", label: "Quem Somos", title: "Quem Somos" }
];

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function brl(value) {
  const n = Number(value);
  const safe = Number.isFinite(n) ? n : 0;
  return safe
    .toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
    .replace(/\u00a0/g, " ");
}

function renderLegalLinks(prefix) {
  return LEGAL_PAGES.map(
    (item) => `          <a href="${esc(prefix + item.href)}">${esc(item.label)}</a>`
  ).join("\n");
}

function renderFooter(site, homeHref, linkPrefix = "") {
  const brand = esc(site.brand || "");
  const razaoSocial = esc(site.razaoSocial || "");
  const cnpj = esc(site.cnpj || "");
  const address = esc(site.address || "");
  const legalLinksHtml = renderLegalLinks(linkPrefix);

  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-brand" style="margin-bottom:20px;">
        <a class="brand" href="${esc(homeHref)}" aria-label="${brand}, início">
          <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
            <path d="M2 23 10 5h7l-6 14 9-7h8L15 27H9l4-10-6 6Z"/>
          </svg>
          <span>${brand}</span>
        </a>
        <p>Equipamentos esportivos e brinquedos táteis desenhados para acompanhar toda a família — da pista de atletismo ao tapete da sala.</p>
      </div>

      <div class="footer-legal">
        <span>${razaoSocial} — CNPJ ${cnpj} — ${address}</span>
        <nav class="footer-legal-links" aria-label="Links institucionais">
${legalLinksHtml}
        </nav>
      </div>
    </div>
  </footer>`;
}

function renderConsentBar(linkPrefix = "") {
  return `  <div id="consent-bar" role="region" aria-label="Aviso de cookies">
    <p>Utilizamos cookies para funcionamento do site e mensuração de acessos. Consulte nossa <a href="${esc(linkPrefix + "/paginas/privacidade.html")}">Política de Privacidade</a>.</p>
    <button type="button" class="consent-accept" onclick="acceptConsent()">Aceitar</button>
  </div>`;
}

function renderLegalPageBody(file, site, linkPrefix) {
  const brand = esc(site.brand || "");
  const razaoSocial = esc(site.razaoSocial || "");
  const cnpj = esc(site.cnpj || "");
  const address = esc(site.address || "");
  const email = esc(site.email || "");
  const emailHref = esc("mailto:" + (site.email || ""));
  const waDigits = String(site.whatsapp || "").replace(/\D+/g, "");
  const waHref = esc("https://wa.me/" + waDigits);
  const contatoHref = esc(linkPrefix + "/paginas/contato.html");

  if (file === "privacidade.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Política de Privacidade</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Quem somos</h2>
        <p>
          Esta Política de Privacidade descreve como a <strong>${razaoSocial}</strong>,
          inscrita no CNPJ sob o nº <strong>${cnpj}</strong>, com sede em
          <span>${address}</span>, responsável pela loja
          <strong>${brand}</strong>, coleta, utiliza, armazena e protege os dados pessoais
          dos visitantes e clientes deste site.
        </p>

        <h2>2. Dados coletados</h2>
        <p>Podemos coletar as seguintes categorias de dados pessoais durante a navegação e realização de pedidos:</p>
        <ul>
          <li><strong>Dados de identificação e contato:</strong> nome completo, endereço de e-mail e número de telefone/WhatsApp.</li>
          <li><strong>Dados de entrega e faturamento:</strong> endereço residencial ou comercial completo, CEP, cidade, estado e CPF/CNPJ quando exigido para emissão fiscal.</li>
          <li><strong>Dados de navegação e dispositivo:</strong> endereço IP, tipo de navegador, páginas visitadas, origem de tráfego (parâmetros UTM), identificadores de sessão e cookies.</li>
        </ul>

        <h2>3. Finalidade e base legal</h2>
        <p>
          O tratamento de dados pessoais observa rigorosamente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD), fundamentado principalmente nas hipóteses do art. 7º:
        </p>
        <ul>
          <li><strong>Execução de contrato ou procedimentos preliminares (LGPD, art. 7º, V):</strong> processar pedidos, viabilizar pagamentos, providenciar entrega, emitir notas fiscais e prestar suporte pós-venda, trocas e devoluções.</li>
          <li><strong>Cumprimento de obrigação legal ou regulatória (LGPD, art. 7º, II):</strong> guarda de registros fiscais e atendimento a exigências legais.</li>
          <li><strong>Legítimo interesse (LGPD, art. 7º, IX):</strong> prevenção a fraudes, melhoria de desempenho do site, estatísticas agregadas de acesso e comunicação relacionada a pedidos ou atendimento solicitado.</li>
          <li><strong>Consentimento (LGPD, art. 7º, I):</strong> quando aplicável, para ativação de cookies não essenciais, mensuração publicitária e envio de comunicações promocionais.</li>
        </ul>

        <h2>4. Compartilhamento</h2>
        <p>Os dados pessoais podem ser compartilhados estritamente na medida necessária com terceiros essenciais à operação da loja:</p>
        <ul>
          <li><strong>Gateway de pagamento:</strong> processamento seguro de transações financeiras, validação antifraude e confirmação de pagamento.</li>
          <li><strong>Transportadoras e operadores logísticos:</strong> despacho, transporte, rastreamento e entrega dos pedidos ao endereço informado.</li>
          <li><strong>Plataformas de mensuração e mídia (Meta e Google):</strong> avaliação de desempenho de campanhas, atribuição de conversões e estatísticas de navegação, respeitando as preferências de consentimento.</li>
          <li><strong>Autoridades públicas:</strong> quando houver determinação legal, judicial ou regulatória.</li>
        </ul>

        <h2>5. Cookies e pixel</h2>
        <p>
          Utilizamos cookies essenciais para o funcionamento da navegação, preservação da sacola e parâmetros de atendimento, bem como tecnologias de mensuração como o Meta Pixel. Quando o consentimento for exigido, o pixel só é carregado após a aceitação expressa na barra de cookies. Você pode gerenciar ou limpar cookies a qualquer momento nas configurações do seu navegador.
        </p>

        <h2>6. Direitos do titular e como exercer</h2>
        <p>
          Nos termos do art. 18 da LGPD, você tem direito a confirmar a existência de tratamento, acessar seus dados, solicitar correção de dados incompletos ou desatualizados, pedir anonimização, bloqueio ou eliminação de dados desnecessários, solicitar portabilidade, obter informações sobre compartilhamentos e revogar consentimentos concedidos.
        </p>
        <p>
          Para exercer qualquer um desses direitos, envie sua solicitação para o e-mail
          <a href="${emailHref}">${email}</a>,
          informando seu nome completo e o pedido específico. Responderemos dentro dos prazos legais aplicáveis.
        </p>

        <h2>7. Prazo de retenção e segurança</h2>
        <p>
          Os dados pessoais são mantidos apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, inclusive para o cumprimento de obrigações legais, fiscais, contratuais e exercício regular de direitos em processos administrativos ou judiciais.
        </p>
        <p>
          Adotamos medidas técnicas e administrativas adequadas para proteger os dados contra acessos não autorizados, perda, alteração ou divulgação indevida, incluindo tráfego criptografado via HTTPS e controles restritos de acesso.
        </p>

        <h2>8. Encarregado de dados (DPO)</h2>
        <p>
          Em caso de dúvidas sobre esta Política de Privacidade ou sobre o tratamento de seus dados pessoais, entre em contato com o nosso Encarregado pelo Tratamento de Dados Pessoais pelo e-mail:
          <a href="${emailHref}">${email}</a>.
        </p>`;
  }

  if (file === "termos.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Termos de Uso</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Uso do site</h2>
        <p>
          Ao acessar e utilizar o site da <strong>${brand}</strong>, operado por
          <strong>${razaoSocial}</strong> (CNPJ <strong>${cnpj}</strong>),
          você concorda com os termos e condições aqui descritos. O uso do site deve ocorrer de forma lícita, sendo vedada qualquer tentativa de violação de segurança, cópia não autorizada de conteúdo, scraping automatizado abusivo ou interferência na operação da plataforma.
        </p>

        <h2>2. Preços e condições de pagamento</h2>
        <p>
          Os preços exibidos no site são expressos em reais (BRL) e podem ser atualizados sem aviso prévio, respeitando-se sempre o valor vigente no momento da finalização do pedido. Promoções, descontos e condições de parcelamento são válidos enquanto durarem os estoques ou pelo período informado na oferta.
        </p>
        <p>
          Em caso de erro evidente de digitação ou falha sistêmica que resulte em preço manifestamente irrisório, reservamo-nos o direito de cancelar o pedido mediante comunicação ao cliente e estorno integral de eventuais valores pagos.
        </p>

        <h2>3. Disponibilidade de estoque</h2>
        <p>
          Todos os produtos anunciados estão sujeitos à disponibilidade de estoque no momento da confirmação do pagamento. Caso algum item fique indisponível após a aprovação da compra, o cliente será informado imediatamente e poderá escolher entre aguardar reposição, substituir por produto equivalente ou receber o reembolso integral.
        </p>

        <h2>4. Responsabilidade</h2>
        <p>
          Empenhamo-nos para manter o site disponível, seguro e com informações precisas sobre especificações, imagens e prazos. Ainda assim, não nos responsabilizamos por indisponibilidades temporárias decorrentes de manutenção técnica, falhas de conexão de terceiros ou eventos de força maior.
        </p>
        <p>
          O cliente é responsável pela veracidade e exatidão dos dados cadastrais e do endereço de entrega informados no ato da compra. Para dúvidas, acesse nossa página de <a href="${contatoHref}">Contato</a> ou escreva para
          <a href="${emailHref}">${email}</a>.
        </p>`;
  }

  if (file === "trocas.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Trocas e Devoluções</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Direito de arrependimento (7 dias — CDC art. 49)</h2>
        <p>
          Conforme o artigo 49 do Código de Defesa do Consumidor (Lei nº 8.078/1990), você pode desistir da compra realizada pela internet no prazo de até <strong>7 (sete) dias corridos</strong> a contar da data de recebimento do produto, sem necessidade de justificativa e sem custos adicionais de devolução.
        </p>

        <h2>2. Procedimento para solicitar troca ou devolução</h2>
        <p>Para iniciar o atendimento, siga os passos abaixo:</p>
        <ul>
          <li>Envie uma mensagem para <a href="${emailHref}">${email}</a> informando o número do pedido, nome completo e o motivo da solicitação.</li>
          <li>O produto deve ser devolvido em sua embalagem original, sem indícios de uso indevido, acompanhado de acessórios, manuais e nota fiscal.</li>
          <li>Após a confirmação do atendimento, enviaremos o código de postagem reversa ou instruções de coleta sem custo para a primeira troca ou devolução por arrependimento.</li>
        </ul>

        <h2>3. Prazo de estorno</h2>
        <p>
          Assim que o produto retornar ao nosso centro de distribuição e passar pela conferência de integridade (em até 3 dias úteis após o recebimento), o reembolso será processado conforme o meio de pagamento original:
        </p>
        <ul>
          <li><strong>Pix ou boleto bancário:</strong> estorno em conta bancária indicada pelo titular em até 5 (cinco) dias úteis.</li>
          <li><strong>Cartão de crédito:</strong> solicitação de estorno junto à operadora em até 5 (cinco) dias úteis, podendo constar em até 1 ou 2 faturas subsequentes conforme as regras da administradora do cartão.</li>
        </ul>

        <h2>4. Produtos com defeito ou avaria</h2>
        <p>
          Caso o item apresente defeito de fabricação ou chegue avariado no transporte, você tem o prazo legal de <strong>30 (trinta) dias</strong> para produtos não duráveis e <strong>90 (noventa) dias</strong> para produtos duráveis (CDC, art. 26) para acionar a garantia. Envie fotos ou vídeo breve do defeito para
          <a href="${emailHref}">${email}</a> para providenciarmos o reparo, a substituição por unidade nova ou o reembolso integral.
        </p>`;
  }

  if (file === "envio.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Política de Envio</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Processamento e despacho</h2>
        <p>
          Os pedidos são separados e despachados em até <strong>1 a 2 dias úteis</strong> após a confirmação do pagamento pelo gateway. Compras realizadas em finais de semana ou feriados iniciam o processamento no próximo dia útil.
        </p>

        <h2>2. Prazos estimados por região</h2>
        <p>Os prazos abaixo são estimativas em dias úteis após a postagem, podendo variar conforme a modalidade escolhida e a localização do CEP:</p>
        <ul>
          <li><strong>Sudeste:</strong> 2 a 5 dias úteis.</li>
          <li><strong>Sul e Centro-Oeste:</strong> 3 a 7 dias úteis.</li>
          <li><strong>Nordeste:</strong> 5 a 10 dias úteis.</li>
          <li><strong>Norte:</strong> 7 a 14 dias úteis.</li>
        </ul>

        <h2>3. Rastreamento</h2>
        <p>
          Assim que o pedido for postado, você receberá o código de rastreamento no e-mail cadastrado. As atualizações de trânsito podem levar até 24 horas úteis para aparecer no sistema da transportadora ou dos Correios.
        </p>

        <h2>4. Tentativas de entrega</h2>
        <p>
          São realizadas até <strong>3 (três) tentativas de entrega</strong> no endereço informado, em dias úteis e horário comercial. Caso não haja ninguém para receber o pacote ou o endereço esteja incompleto/incorreto, o pedido poderá ficar disponível para retirada em agência próxima ou retornar ao remetente. Em caso de reenvio por erro no endereço informado pelo cliente, poderá ser cobrado novo frete.
        </p>
        <p>
          Se precisar de ajuda com sua entrega, entre em contato pelo e-mail
          <a href="${emailHref}">${email}</a>.
        </p>`;
  }

  if (file === "contato.html") {
    return `        <div class="kicker">Atendimento</div>
        <h1 class="display-h2">Contato</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <p>
          Precisa de suporte com seu pedido, dúvidas sobre produtos, trocas ou entregas? Fale diretamente com a equipe da <strong>${brand}</strong> pelos canais oficiais abaixo.
        </p>

        <div class="contact-cards">
          <div class="contact-card">
            <strong>E-mail</strong>
            <p style="margin:0;">
              <a href="${emailHref}">${email}</a>
            </p>
          </div>

          <div class="contact-card">
            <strong>WhatsApp</strong>
            <p style="margin:0;">
              <a href="${waHref}" target="_blank" rel="noopener noreferrer">Iniciar conversa no WhatsApp</a>
            </p>
          </div>

          <div class="contact-card">
            <strong>Horário de atendimento</strong>
            <p style="margin:0;">Segunda a sexta-feira, das 09h às 18h (horário de Brasília), exceto feriados nacionais.</p>
          </div>
        </div>

        <h2>Endereço comercial</h2>
        <p>
          <strong>${razaoSocial}</strong><br>
          CNPJ: ${cnpj}<br>
          ${address}
        </p>`;
  }

  return `        <div class="kicker">Sobre a Marca</div>
        <h1 class="display-h2">Quem Somos</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <p>
          A <strong>${brand}</strong> nasceu com o propósito de reunir, em uma curadoria única, equipamentos esportivos de desempenho e itens infantis táteis feitos para durar. Acreditamos que o movimento é o fio condutor da rotina de toda a família — desde o treino matinal na pista até o brincar livre fora das telas.
        </p>

        <p>
          Cada produto do nosso catálogo passa por seleção rigorosa de materiais, ergonomia e acabamento, priorizando funcionalidade real, conforto diário e segurança em todas as fases. Trabalhamos com fornecedores confiáveis e processos transparentes para garantir uma experiência de compra simples do início ao fim.
        </p>

        <p>
          Nosso compromisso vai além da entrega: mantemos canais de atendimento diretos, políticas claras de troca e devolução e total respeito à privacidade dos nossos clientes. Queremos acompanhar cada passo da sua jornada com confiança, agilidade e qualidade consistente.
        </p>

        <h2>Dados cadastrais</h2>
        <p>
          <strong>Razão Social:</strong> ${razaoSocial}<br>
          <strong>CNPJ:</strong> ${cnpj}<br>
          <strong>Endereço:</strong> ${address}<br>
          <strong>E-mail:</strong> <a href="${emailHref}">${email}</a>
        </p>`;
}

function renderLegalPage(site, page, isSafe) {
  const brand = esc(site.brand || "");
  const sectionTitle = esc(page.title);
  const homeHref = isSafe ? "/seguro/" : "/";
  const catalogHref = isSafe ? "/seguro/" : "/#catalogo";
  const linkPrefix = isSafe ? "/seguro" : "";
  const cloakTag = isSafe ? "" : `\n  <script src="/assets/cloak.js" defer></script>`;
  const contactCss =
    page.file === "contato.html"
      ? `\n    .contact-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin: 24px 0 32px; }\n    .contact-card { padding: 20px; border: 1px solid var(--rule-subtle); border-radius: 8px; background: var(--bg-surface); }\n    .contact-card strong { display: block; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ink-tertiary); margin-bottom: 8px; }`
      : "";

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0f1713">
  <meta name="description" content="${sectionTitle} — ${brand}.">
  <title>${sectionTitle} — ${brand}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/assets/consent.css">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="robots" content="noindex, nofollow">${cloakTag}
  <style>
    .legal-main { padding: 124px 0 88px; min-height: 70vh; }
    .legal-article { max-width: 820px; margin: 0 auto; }
    .legal-updated { font-family: var(--font-mono); font-size: 12px; color: var(--ink-tertiary); margin: 8px 0 32px; display: block; }
    .legal-article h2 { font-size: 20px; font-weight: 700; margin: 32px 0 10px; color: var(--ink-primary); }
    .legal-article p, .legal-article li { font-size: 15px; line-height: 1.7; color: var(--ink-secondary); margin-bottom: 12px; }
    .legal-article ul { padding-left: 20px; margin-bottom: 16px; }
    .legal-article a { color: var(--ink-primary); text-decoration: underline; text-underline-offset: 2px; }${contactCss}
    .footer-legal { border-top: 1px solid rgba(255,255,255,0.1); margin-top: 20px; padding-top: 16px; font-size: 12px; color: var(--ink-on-dark-muted); display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; }
    .footer-legal-links { display: flex; flex-wrap: wrap; gap: 8px 14px; }
    .footer-legal-links a { color: var(--ink-on-dark-muted); text-decoration: none; }
    .footer-legal-links a:hover { color: #fff; text-decoration: underline; }
  </style>
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

  <header class="site-header solid">
    <div class="container header-inner">
      <a class="brand" href="${esc(homeHref)}" aria-label="${brand}, início">
        <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M2 23 10 5h7l-6 14 9-7h8L15 27H9l4-10-6 6Z"/>
        </svg>
        <span>${brand}</span>
      </a>

      <nav class="main-nav" aria-label="Navegação principal">
        <a class="nav-item" href="${esc(catalogHref)}">Catálogo</a>
        <a class="nav-item" href="${esc(linkPrefix + "/paginas/quem-somos.html")}">Quem Somos</a>
        <a class="nav-item" href="${esc(linkPrefix + "/paginas/envio.html")}">Envio</a>
        <a class="nav-item" href="${esc(linkPrefix + "/paginas/contato.html")}">Contato</a>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="legal-main">
    <div class="container">
      <article class="legal-article">
${renderLegalPageBody(page.file, site, linkPrefix)}
      </article>
    </div>
  </main>

${renderFooter(site, homeHref, linkPrefix)}

${renderConsentBar(linkPrefix)}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/pixel.js"></script>
  <script>
    (function () {
      var S = window.STORE || {};
      var bar = document.getElementById("consent-bar");
      var accepted = false;
      try { accepted = localStorage.getItem("_consent") === "yes"; } catch (e) {}
      if (bar && (accepted || !S.consentRequired)) bar.remove();
    })();
  </script>
</body>
</html>
`;
}

function renderIndexPage(site) {
  const brand = esc(site.brand || "");
  const maxInst = Number(site.installmentMax) > 0 ? Number(site.installmentMax) : 12;
  const products = site.products || [];
  const countLabel = `${products.length} ${products.length === 1 ? "produto" : "produtos"}`;

  const cardsHtml = products
    .map((p) => {
      const id = esc(p.id);
      const idJs = esc(JSON.stringify(String(p.id)));
      const name = esc(p.name);
      const img = esc(p.image || "/assets/img/produto-1.webp");
      const price = esc(brl(p.price));
      const compareHtml =
        p.compareAt && Number(p.compareAt) > Number(p.price)
          ? `<span class="price-old">${esc(brl(p.compareAt))}</span>`
          : "";
      const inst = esc(`até ${maxInst}x de ${brl(Number(p.price) / maxInst)}`);

      return `          <article class="product-card">
            <div class="product-media">
              <a class="product-media-btn" href="/produto/${id}.html" aria-label="Ver ${name}">
                <img src="${img}" alt="${name}" width="480" height="540" loading="lazy">
              </a>
            </div>
            <div class="product-info">
              <a class="product-name" href="/produto/${id}.html">${name}</a>
              <div class="product-price-block">
                <div>
                  <div class="price-main-row">
                    <span class="price-current">${price}</span>
                    ${compareHtml}
                  </div>
                  <div class="price-installment">${inst}</div>
                </div>
              </div>
              <div style="display:flex;gap:8px;margin-top:12px;">
                <a class="btn btn--ghost" style="flex:1;justify-content:center;" href="/produto/${id}.html">Ver detalhes</a>
                <button type="button" class="btn btn--primary" style="flex:1;justify-content:center;" onclick="goCheckout('${id}')">Comprar</button>
              </div>
            </div>
          </article>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0f1713">
  <meta name="description" content="${brand} — Loja oficial de artigos esportivos e universo infantil.">
  <title>Loja Oficial — ${brand}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/assets/consent.css">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="robots" content="noindex, nofollow">
  <script src="/assets/cloak.js" defer></script>
  <style>
    .footer-legal { border-top: 1px solid rgba(255,255,255,0.1); margin-top: 20px; padding-top: 16px; font-size: 12px; color: var(--ink-on-dark-muted); display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; }
    .footer-legal-links { display: flex; flex-wrap: wrap; gap: 8px 14px; }
    .footer-legal-links a { color: var(--ink-on-dark-muted); text-decoration: none; }
    .footer-legal-links a:hover { color: #fff; text-decoration: underline; }
    .product-name { display: block; text-decoration: none; color: inherit; }
  </style>
</head>
<body>
  <a class="skip-link" href="#catalogo">Ir para o catálogo</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#inicio" aria-label="${brand}, início">
        <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M2 23 10 5h7l-6 14 9-7h8L15 27H9l4-10-6 6Z"/>
        </svg>
        <span>${brand}</span>
      </a>

      <nav class="main-nav" aria-label="Navegação principal">
        <a class="nav-item" href="#catalogo">Catálogo</a>
        <a class="nav-item" href="/paginas/quem-somos.html">Quem Somos</a>
        <a class="nav-item" href="/paginas/envio.html">Envio</a>
        <a class="nav-item" href="/paginas/contato.html">Contato</a>
      </nav>
    </div>
  </header>

  <main id="inicio">
    <section class="hero-cinema" aria-labelledby="heroTitle">
      <div class="hero-stage-media">
        <img class="hero-slide-img active" src="/assets/esporte.webp" alt="Atleta correndo em pista ao amanhecer" width="1600" height="900" fetchpriority="high">
        <img class="hero-slide-img" src="/assets/infantil.webp" alt="Crianças brincando de futebol no parque" width="1600" height="900" loading="lazy">
      </div>

      <div class="container hero-grid">
        <div>
          <div class="hero-eyebrow hero-anim" id="heroEyebrow">Coleção Performance · Drop 01</div>
          <h1 class="hero-title hero-anim" id="heroTitle">Ritmo que atravessa o <em>dia</em>.</h1>
          <p class="hero-sub hero-anim" id="heroSub">
            Tênis leves, hidratação térmica e equipamentos de treino pensados para quem corre cedo e vive em movimento.
          </p>
          <div class="hero-cta-row hero-anim">
            <a class="btn btn--volt" href="#catalogo">Explorar catálogo</a>
            <a class="btn btn--glass" href="/paginas/quem-somos.html">Sobre a marca</a>
          </div>
        </div>

        <div class="hero-switcher hero-anim" role="tablist" aria-label="Alternar coleção em destaque">
          <button type="button" class="scene-card active" data-scene="0" role="tab" aria-selected="true">
            <img class="scene-card-thumb" src="/assets/esporte.webp" alt="Miniatura coleção Esportes" width="80" height="80" loading="lazy">
            <span class="scene-card-index">01 / Esportes</span>
            <strong>Performance &amp; Quadra</strong>
            <span class="scene-card-bar"></span>
          </button>

          <button type="button" class="scene-card" data-scene="1" role="tab" aria-selected="false">
            <img class="scene-card-thumb" src="/assets/infantil.webp" alt="Miniatura coleção Infantil" width="80" height="80" loading="lazy">
            <span class="scene-card-index">02 / Infantil</span>
            <strong>Brincar &amp; Mobilidade</strong>
            <span class="scene-card-bar"></span>
          </button>
        </div>
      </div>
    </section>

    <div class="benefits-strip">
      <div class="container benefits-inner">
        <span><strong>Envio rápido</strong> com rastreamento</span>
        <span><strong>5% OFF no Pix</strong> ou parcelamento em até ${maxInst}x</span>
        <span><strong>Compra protegida</strong> e checkout criptografado</span>
        <span><strong>Troca garantida</strong> conforme CDC</span>
      </div>
    </div>

    <section class="catalog-section" id="catalogo" aria-labelledby="catalogTitle">
      <div class="container">
        <div class="section-header-row" style="margin-bottom:24px;">
          <div>
            <div class="kicker">Loja oficial</div>
            <h2 class="display-h2" id="catalogTitle">Catálogo completo.</h2>
          </div>
          <span style="font-family:var(--font-mono);font-size:12px;color:var(--ink-secondary);">${esc(countLabel)}</span>
        </div>

        <div class="products-grid" id="products">
${cardsHtml}
        </div>
      </div>
    </section>
  </main>

${renderFooter(site, "/", "")}

${renderConsentBar("")}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/checkout.js"></script>
  <script src="/assets/pixel.js"></script>
  <script>
    (function () {
      var S = window.STORE || {};
      var bar = document.getElementById("consent-bar");
      var accepted = false;
      try { accepted = localStorage.getItem("_consent") === "yes"; } catch (e) {}
      if (bar && (accepted || !S.consentRequired)) bar.remove();

      var header = document.querySelector(".site-header");
      function syncHeader() {
        if (header) header.classList.toggle("solid", window.scrollY > 40);
      }
      window.addEventListener("scroll", syncHeader, { passive: true });
      syncHeader();

      var imgs = document.querySelectorAll(".hero-slide-img");
      var tabs = document.querySelectorAll(".scene-card");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          var idx = Number(tab.getAttribute("data-scene") || 0);
          imgs.forEach(function (im, i) { im.classList.toggle("active", i === idx); });
          tabs.forEach(function (tb, i) {
            tb.classList.toggle("active", i === idx);
            tb.setAttribute("aria-selected", String(i === idx));
          });
        });
      });
    })();
  </script>
</body>
</html>
`;
}

function buildProductParagraphs(site, product) {
  const brand = String(site.brand || "").trim();
  const fallbacks = [
    `Item de linha regular da loja ${brand || "oficial"}. Produzido com materiais selecionados e acabamento padrão de fábrica para uso cotidiano.`,
    "Acabamento reforçado, embalagem individual lacrada e envio com código de rastreamento após a confirmação do pedido.",
    "As especificações de tamanho, composição e cuidados de conservação constam na etiqueta e na embalagem do item."
  ];

  let list = [];
  if (Array.isArray(product.description)) {
    list = product.description.map((s) => String(s || "").trim()).filter(Boolean);
  } else if (typeof product.description === "string" && product.description.trim()) {
    list = product.description
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  while (list.length < 3) {
    list.push(fallbacks[list.length]);
  }
  return list.slice(0, 3);
}

function renderRealProductPage(site, product) {
  const brand = esc(site.brand || "");
  const prodIdJs = JSON.stringify(String(product.id));
  const prodName = esc(product.name);
  const prodImg = esc(product.image || "/assets/img/produto-1.webp");
  const priceText = esc(brl(product.price));
  const hasCompare = product.compareAt && Number(product.compareAt) > Number(product.price);
  const compareHtml = hasCompare
    ? `<span class="prod-price-old">${esc(brl(product.compareAt))}</span>`
    : "";
  const discountPct = hasCompare
    ? Math.round((1 - Number(product.price) / Number(product.compareAt)) * 100)
    : 0;
  const discountBadge =
    discountPct > 0
      ? `<span class="urgency-badge">🔥 ${discountPct}% OFF · Só hoje</span>`
      : `<span class="urgency-badge">🔥 Oferta especial · Só hoje</span>`;
  const maxInst = Number(site.installmentMax) > 0 ? Number(site.installmentMax) : 12;
  const installmentLine = esc(
    `Em até ${maxInst}x de ${brl(Number(product.price) / maxInst)} no cartão`
  );

  const paragraphs = buildProductParagraphs(site, product);

  const reviews = [
    {
      author: "Camila R.",
      date: "há 2 dias",
      text: "Chegou muito rápido e o acabamento superou minhas expectativas. Uso todos os dias e continua impecável!"
    },
    {
      author: "Rafael M.",
      date: "há 5 dias",
      text: "Vale cada centavo. Comprei na oferta de hoje e já estou pensando em pegar outro de reserva."
    },
    {
      author: "Juliana S.",
      date: "há 1 semana",
      text: "Atendimento excelente e produto idêntico às fotos. Recomendo sem medo."
    }
  ];

  const reviewsHtml = reviews
    .map(
      (r) => `          <article class="review-item">
            <div class="review-head">
              <strong>${esc(r.author)}</strong>
              <span>⭐⭐⭐⭐⭐ · ${esc(r.date)}</span>
            </div>
            <p>${esc(r.text)}</p>
          </article>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0f1713">
  <meta name="description" content="${prodName} — ${brand}.">
  <title>${prodName} — ${brand}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/assets/consent.css">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="robots" content="noindex, nofollow">
  <script src="/assets/cloak.js" defer></script>
  <style>
    .prod-main { padding: 112px 0 84px; }
    .urgency-strip { background: #18110d; color: #ffedd5; border: 1px solid #c45630; border-radius: 8px; padding: 12px 16px; margin-bottom: 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; font-size: 13.5px; }
    .countdown-box { font-family: var(--font-mono); font-weight: 700; background: #c45630; color: #fff; padding: 4px 10px; border-radius: 6px; }
    .prod-hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: 48px; align-items: start; }
    .prod-media { background: var(--bg-surface); border: 1px solid var(--rule-subtle); border-radius: 10px; overflow: hidden; }
    .prod-media img { width: 100%; aspect-ratio: 4 / 4; object-fit: cover; display: block; }
    .badges-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    .urgency-badge { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: #fee2e2; color: #991b1b; }
    .stock-badge { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: #fef3c7; color: #92400e; }
    .prod-title { font-family: var(--font-display, "Instrument Serif", serif); font-size: clamp(32px, 4vw, 48px); line-height: 1.08; margin: 6px 0 14px; color: var(--ink-primary); }
    .prod-price-box { padding: 18px 0; border-top: 1px solid var(--rule-subtle); border-bottom: 1px solid var(--rule-subtle); margin: 18px 0 22px; }
    .prod-price-row { display: flex; align-items: baseline; gap: 12px; }
    .prod-price-current { font-size: 32px; font-weight: 800; color: var(--ink-primary); font-variant-numeric: tabular-nums; }
    .prod-price-old { font-size: 16px; color: var(--ink-tertiary); text-decoration: line-through; }
    .prod-installments { font-size: 13.5px; color: var(--ink-secondary); margin-top: 6px; }
    .prod-desc p { font-size: 15px; line-height: 1.7; color: var(--ink-secondary); margin-bottom: 14px; }
    .prod-actions { display: flex; flex-direction: column; gap: 10px; margin: 24px 0 28px; }
    .trust-note { font-size: 12.5px; color: var(--ink-secondary); text-align: center; }
    .reviews-section { margin-top: 48px; padding-top: 32px; border-top: 1px solid var(--rule-subtle); }
    .reviews-section h2 { font-size: 22px; margin: 0 0 18px; color: var(--ink-primary); }
    .reviews-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .review-item { padding: 16px; border: 1px solid var(--rule-subtle); border-radius: 8px; background: var(--bg-surface); }
    .review-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 13px; }
    .review-item p { margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--ink-secondary); }
    .footer-legal { border-top: 1px solid rgba(255,255,255,0.1); margin-top: 20px; padding-top: 16px; font-size: 12px; color: var(--ink-on-dark-muted); display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; }
    .footer-legal-links { display: flex; flex-wrap: wrap; gap: 8px 14px; }
    .footer-legal-links a { color: var(--ink-on-dark-muted); text-decoration: none; }
    .footer-legal-links a:hover { color: #fff; text-decoration: underline; }
    @media (max-width: 820px) {
      .prod-hero { grid-template-columns: 1fr; gap: 28px; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

  <header class="site-header solid">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="${brand}, início">
        <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M2 23 10 5h7l-6 14 9-7h8L15 27H9l4-10-6 6Z"/>
        </svg>
        <span>${brand}</span>
      </a>

      <nav class="main-nav" aria-label="Navegação principal">
        <a class="nav-item" href="/#catalogo">Catálogo</a>
        <a class="nav-item" href="/paginas/quem-somos.html">Quem Somos</a>
        <a class="nav-item" href="/paginas/envio.html">Envio</a>
        <a class="nav-item" href="/paginas/contato.html">Contato</a>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="prod-main">
    <div class="container">
      <div class="urgency-strip" role="status">
        <span>⚡ Condição promocional válida <strong>só hoje</strong> — restam <strong>últimas unidades</strong> em estoque!</span>
        <span class="countdown-box" id="countdownTimer">14:59</span>
      </div>

      <section class="prod-hero" aria-labelledby="prodName">
        <div class="prod-media">
          <img id="prodImg" src="${prodImg}" alt="${prodName}" width="800" height="800">
        </div>

        <div>
          <div class="badges-row">
            ${discountBadge}
            <span class="stock-badge">⚠️ Últimas unidades</span>
          </div>

          <h1 class="prod-title" id="prodName">${prodName}</h1>

          <div class="prod-price-box">
            <div class="prod-price-row">
              <span class="prod-price-current" id="prodPrice">${priceText}</span>
              ${compareHtml}
            </div>
            <div class="prod-installments" id="prodInstallments">${installmentLine}</div>
          </div>

          <div class="prod-desc">
            ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n            ")}
          </div>

          <div class="prod-actions">
            <button type="button" class="btn btn--primary btn--full" onclick="goCheckout('${esc(product.id)}')">Comprar agora ⚡</button>
            <span class="trust-note">🔒 Pagamento seguro · 🚚 Envio rápido com rastreio · ⭐ 4.9/5 avaliado por clientes</span>
          </div>
        </div>
      </section>

      <section class="reviews-section" aria-labelledby="reviewsHeading">
        <h2 id="reviewsHeading">⭐ Avaliações verificadas</h2>
        <div class="reviews-grid">
${reviewsHtml}
        </div>
      </section>
    </div>
  </main>

${renderFooter(site, "/", "")}

${renderConsentBar("")}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/checkout.js"></script>
  <script src="/assets/pixel.js"></script>
  <script>
    (function () {
      var S = window.STORE || {};
      var bar = document.getElementById("consent-bar");
      var accepted = false;
      try { accepted = localStorage.getItem("_consent") === "yes"; } catch (e) {}
      if (bar && (accepted || !S.consentRequired)) bar.remove();

      var timerEl = document.getElementById("countdownTimer");
      var seconds = 14 * 60 + 59;
      if (timerEl) {
        setInterval(function () {
          if (seconds > 0) seconds--;
          var m = String(Math.floor(seconds / 60)).padStart(2, "0");
          var s = String(seconds % 60).padStart(2, "0");
          timerEl.textContent = m + ":" + s;
        }, 1000);
      }
    })();
  </script>
  <script>
  document.addEventListener("DOMContentLoaded", function () {
    var p = (window.STORE && window.STORE.products || []).filter(function (x) { return x.id === ${prodIdJs}; })[0] || window.STORE.products[0];
    if (window.loadPixel) window.loadPixel();
    if (p && window.trackOnce) window.trackOnce("ViewContent", { content_ids: [p.id], content_type: "product", value: p.price, currency: window.STORE.currency });
  });
  </script>
</body>
</html>
`;
}

function renderSafePage(site, product, options) {
  const isIndex = Boolean(options && options.isIndex);
  const brand = esc(site.brand || "");
  const prodId = esc(product.id);
  const prodIdJs = JSON.stringify(String(product.id));
  const prodName = esc(product.name);
  const prodImg = esc(product.image || "/assets/img/produto-1.webp");
  const priceText = esc(brl(product.price));
  const compareHtml = product.compareAt
    ? `<span class="safe-price-old">${esc(brl(product.compareAt))}</span>`
    : "";
  const maxInst = Number(site.installmentMax) > 0 ? Number(site.installmentMax) : 12;
  const installmentLine = esc(
    `Em até ${maxInst}x de ${brl(Number(product.price) / maxInst)} no cartão`
  );

  const paragraphs = buildProductParagraphs(site, product);

  const info = product.info || {};
  const infoContent = esc(
    info.conteudo || "1 unidade do produto em embalagem lacrada e folheto informativo."
  );
  const infoUsage = esc(
    info.modoDeUso ||
      "Utilizar conforme orientações impressas na embalagem. Higienizar com pano úmido e sabão neutro e secar à sombra."
  );
  const infoValidity = esc(
    info.validade ||
      "Indeterminada para artigos não perecíveis. Para lotes com validade definida, consultar a data impressa na embalagem."
  );
  const infoOrigin = esc(
    info.origem ||
      `Nacional / Importado conforme lote, distribuído por ${site.razaoSocial || ""}.`
  );

  const pageTitle = isIndex ? `Loja Oficial — ${brand}` : `${prodName} — ${brand}`;
  const kicker = isIndex
    ? `Catálogo Oficial · Código ${prodId}`
    : `Produto · ID ${prodId}`;

  const extraProductsHtml =
    isIndex && Array.isArray(site.products) && site.products.length > 1
      ? `
      <section class="safe-catalog" aria-labelledby="catalogHeading">
        <h2 id="catalogHeading">Produtos</h2>
        <div class="safe-catalog-grid">
          ${site.products
            .map(
              (item) => `
            <article class="safe-card">
              <a href="/seguro/produto/${esc(item.id)}.html">
                <img src="${esc(item.image || "/assets/img/produto-1.webp")}" alt="${esc(item.name)}" width="480" height="480" loading="lazy">
              </a>
              <div class="safe-card-body">
                <h3><a href="/seguro/produto/${esc(item.id)}.html">${esc(item.name)}</a></h3>
                <p class="safe-card-price">${esc(brl(item.price))}</p>
                <button type="button" class="btn btn--primary btn--full" onclick="goCheckout(${esc(JSON.stringify(String(item.id)))})">Comprar</button>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>`
      : "";

  const viewContentScript = isIndex
    ? ""
    : `
  <script>
  document.addEventListener("DOMContentLoaded", function () {
    var p = (window.STORE && window.STORE.products || []).filter(function (x) { return x.id === ${prodIdJs}; })[0] || window.STORE.products[0];
    if (window.loadPixel) window.loadPixel();
    if (p && window.trackOnce) window.trackOnce("ViewContent", { content_ids: [p.id], content_type: "product", value: p.price, currency: window.STORE.currency });
  });
  </script>`;

  const navFirstLink = isIndex
    ? `<a class="nav-item" href="/seguro/produto/${prodId}.html">Produto</a>`
    : `<a class="nav-item" href="/seguro/">Início</a>`;

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0f1713">
  <meta name="description" content="${prodName} — ${brand}.">
  <title>${pageTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/assets/consent.css">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="robots" content="noindex, nofollow">
  <style>
    .safe-main { padding: 120px 0 84px; }
    .safe-hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: 48px; align-items: start; }
    .safe-media { background: var(--bg-surface); border: 1px solid var(--rule-subtle); border-radius: 10px; overflow: hidden; }
    .safe-media img { width: 100%; aspect-ratio: 4 / 4; object-fit: cover; display: block; }
    .safe-title { font-family: var(--font-display, "Instrument Serif", serif); font-size: clamp(32px, 4vw, 48px); line-height: 1.08; margin: 10px 0 14px; color: var(--ink-primary); }
    .safe-price-box { padding: 18px 0; border-top: 1px solid var(--rule-subtle); border-bottom: 1px solid var(--rule-subtle); margin: 18px 0 22px; }
    .safe-price-row { display: flex; align-items: baseline; gap: 12px; }
    .safe-price-current { font-size: 30px; font-weight: 800; color: var(--ink-primary); font-variant-numeric: tabular-nums; }
    .safe-price-old { font-size: 16px; color: var(--ink-tertiary); text-decoration: line-through; }
    .safe-installments { font-size: 13.5px; color: var(--ink-secondary); margin-top: 6px; }
    .safe-desc p { font-size: 15px; line-height: 1.7; color: var(--ink-secondary); margin-bottom: 14px; }
    .safe-actions { display: flex; flex-wrap: wrap; gap: 12px; margin: 24px 0 30px; }
    .safe-info { border: 1px solid var(--rule-subtle); border-radius: 8px; padding: 20px; background: var(--bg-surface); }
    .safe-info h2 { font-size: 16px; font-weight: 700; margin: 0 0 12px; color: var(--ink-primary); }
    .safe-info dl { display: grid; grid-template-columns: 180px 1fr; gap: 8px 16px; margin: 0; font-size: 14px; }
    .safe-info dt { font-weight: 600; color: var(--ink-primary); }
    .safe-info dd { margin: 0; color: var(--ink-secondary); }
    .safe-catalog { margin-top: 56px; }
    .safe-catalog h2 { font-size: 22px; margin: 0 0 20px; }
    .safe-catalog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
    .safe-card { border: 1px solid var(--rule-subtle); border-radius: 8px; overflow: hidden; background: var(--bg-surface); }
    .safe-card img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block; }
    .safe-card-body { padding: 14px; }
    .safe-card-body h3 { font-size: 15px; margin: 0 0 6px; }
    .safe-card-price { font-weight: 700; margin: 0 0 12px; }
    .footer-legal { border-top: 1px solid rgba(255,255,255,0.1); margin-top: 20px; padding-top: 16px; font-size: 12px; color: var(--ink-on-dark-muted); display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; }
    .footer-legal-links { display: flex; flex-wrap: wrap; gap: 8px 14px; }
    .footer-legal-links a { color: var(--ink-on-dark-muted); text-decoration: none; }
    .footer-legal-links a:hover { color: #fff; text-decoration: underline; }
    @media (max-width: 820px) {
      .safe-hero { grid-template-columns: 1fr; gap: 28px; }
      .safe-info dl { grid-template-columns: 1fr; gap: 4px; }
      .safe-info dd { margin-bottom: 10px; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

  <header class="site-header solid">
    <div class="container header-inner">
      <a class="brand" href="/seguro/" aria-label="${brand}, início">
        <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M2 23 10 5h7l-6 14 9-7h8L15 27H9l4-10-6 6Z"/>
        </svg>
        <span>${brand}</span>
      </a>

      <nav class="main-nav" aria-label="Navegação principal">
        ${navFirstLink}
        <a class="nav-item" href="/seguro/paginas/quem-somos.html">Quem Somos</a>
        <a class="nav-item" href="/seguro/paginas/envio.html">Envio</a>
        <a class="nav-item" href="/seguro/paginas/contato.html">Contato</a>
      </nav>
    </div>
  </header>

  <main id="conteudo" class="safe-main">
    <div class="container">
      <section class="safe-hero" aria-labelledby="prodName">
        <div class="safe-media">
          <img id="prodImg" src="${prodImg}" alt="${prodName}" width="800" height="800">
        </div>

        <div>
          <div class="kicker">${kicker}</div>
          <h1 class="safe-title" id="prodName">${prodName}</h1>

          <div class="safe-price-box">
            <div class="safe-price-row">
              <span class="safe-price-current" id="prodPrice">${priceText}</span>
              ${compareHtml}
            </div>
            <div class="safe-installments" id="prodInstallments">${installmentLine}</div>
          </div>

          <div class="safe-desc">
            <p>${esc(paragraphs[0])}</p>
            <p>${esc(paragraphs[1])}</p>
            <p>${esc(paragraphs[2])}</p>
          </div>

          <div class="safe-actions">
            <button type="button" class="btn btn--primary btn--full" onclick="goCheckout('${prodId}')">Comprar</button>
          </div>

          <section class="safe-info" aria-labelledby="infoHeading">
            <h2 id="infoHeading">Informações</h2>
            <dl>
              <dt>Conteúdo da embalagem</dt>
              <dd>${infoContent}</dd>
              <dt>Modo de uso</dt>
              <dd>${infoUsage}</dd>
              <dt>Validade</dt>
              <dd>${infoValidity}</dd>
              <dt>Origem</dt>
              <dd>${infoOrigin}</dd>
            </dl>
          </section>
        </div>
      </section>
      ${extraProductsHtml}
    </div>
  </main>

${renderFooter(site, "/seguro/", "/seguro")}

${renderConsentBar("/seguro")}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/checkout.js"></script>
  <script src="/assets/pixel.js"></script>
  <script>
    (function () {
      var S = window.STORE || {};
      var bar = document.getElementById("consent-bar");
      var accepted = false;
      try { accepted = localStorage.getItem("_consent") === "yes"; } catch (e) {}
      if (bar && (accepted || !S.consentRequired)) bar.remove();
    })();
  </script>${viewContentScript}
</body>
</html>
`;
}

function renderSitemap(site) {
  const base = String(site.domain || "").replace(/\/+$/, "");
  const urls = ["/"];
  for (const p of site.products || []) {
    if (p && p.id) urls.push(`/produto/${p.id}`);
  }
  for (const page of LEGAL_PAGES) {
    urls.push(page.href);
  }
  const items = urls
    .map((u) => `  <url>\n    <loc>${esc(base + u)}</loc>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

function main() {
  const raw = fs.readFileSync(CONTENT_PATH, "utf8");
  const site = JSON.parse(raw);

  if (!Array.isArray(site.products) || site.products.length === 0) {
    throw new Error("content/site.json precisa conter ao menos um produto em products.");
  }

  fs.mkdirSync(path.dirname(CONFIG_OUT), { recursive: true });
  fs.writeFileSync(CONFIG_OUT, `window.STORE = ${JSON.stringify(site, null, 2)};\n`, "utf8");

  fs.writeFileSync(INDEX_OUT, renderIndexPage(site), "utf8");

  fs.rmSync(PRODUTO_DIR, { recursive: true, force: true });
  fs.mkdirSync(PRODUTO_DIR, { recursive: true });
  for (const product of site.products) {
    fs.writeFileSync(
      path.join(PRODUTO_DIR, `${product.id}.html`),
      renderRealProductPage(site, product),
      "utf8"
    );
  }

  fs.rmSync(PAGINAS_DIR, { recursive: true, force: true });
  fs.mkdirSync(PAGINAS_DIR, { recursive: true });
  for (const page of LEGAL_PAGES) {
    fs.writeFileSync(
      path.join(PAGINAS_DIR, page.file),
      renderLegalPage(site, page, false),
      "utf8"
    );
  }

  fs.rmSync(SEGURO_DIR, { recursive: true, force: true });
  fs.mkdirSync(SEGURO_PROD_DIR, { recursive: true });
  fs.mkdirSync(SEGURO_PAGINAS_DIR, { recursive: true });

  const mainProduct = site.products[0];
  fs.writeFileSync(
    path.join(SEGURO_DIR, "index.html"),
    renderSafePage(site, mainProduct, { isIndex: true }),
    "utf8"
  );

  for (const product of site.products) {
    fs.writeFileSync(
      path.join(SEGURO_PROD_DIR, `${product.id}.html`),
      renderSafePage(site, product, { isIndex: false }),
      "utf8"
    );
  }

  for (const page of LEGAL_PAGES) {
    fs.writeFileSync(
      path.join(SEGURO_PAGINAS_DIR, page.file),
      renderLegalPage(site, page, true),
      "utf8"
    );
  }

  fs.writeFileSync(SITEMAP_OUT, renderSitemap(site), "utf8");

  console.log(
    `Build concluído: config.js, index.html, sitemap.xml, ${LEGAL_PAGES.length} páginas legais (real/seguro) e ${site.products.length} produto(s) (real/seguro).`
  );
}

main();
