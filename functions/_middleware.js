const CRAWLER = [
  /facebookexternalhit/i, /facebookcatalog/i, /facebot/i,
  /meta-external/i, /meta-webindexer/i, /meta-externalfetcher/i,
  /linkedinbot/i, /twitterbot/i, /slackbot/i, /discordbot/i,
  /telegrambot/i, /googlebot/i, /bingbot/i, /applebot/i,
  /petalbot/i, /yandex/i, /ahrefs/i, /semrush/i,
  /curl|wget|python-requests|node-fetch|axios|go-http-client|libwww/i,
  /WhatsApp\/[\d.]+\s+A\b/i
];

const HUMAN = [/FBAN|FBAV|FB_IAB|FB4A/i, /Instagram/i];
const META_ASN = 32934;
const SAFE = "/seguro";

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  if (/\.(css|js|mjs|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp4|webm|pdf|xml|txt|json|webmanifest)$/i.test(url.pathname)) {
    return next();
  }

  if (url.pathname === SAFE || url.pathname.indexOf(SAFE + "/") === 0) {
    return next();
  }

  if (url.pathname === "/admin" || url.pathname.indexOf("/admin/") === 0) {
    return next();
  }

  const ua = request.headers.get("user-agent") || "";
  const cf = request.cf || {};
  const force = url.searchParams.get("c");

  let safe;
  if (force === "safe") safe = true;
  else if (force === "real") safe = false;
  else if (HUMAN.some(r => r.test(ua))) safe = false;
  else if (cf.asn === META_ASN) safe = true;
  else if (CRAWLER.some(r => r.test(ua))) safe = true;
  else if ((env.BLOCK_COUNTRIES || "").split(",").filter(Boolean).includes(cf.country)) safe = true;
  else safe = false;

  if (!safe) return next();

  const headers = new Headers(request.headers);
  headers.delete("cookie");
  headers.set("x-cloak", "1");

  const path = url.pathname === "/" ? "/" : url.pathname;
  const mk = (p) => new Request(new URL(p, url.origin).toString(), { method: "GET", headers });

  let res;
  if (env.ASSETS) {
    res = await env.ASSETS.fetch(mk(SAFE + path));
  } else {
    res = await fetch(mk(SAFE + path), { cf: { cacheEverything: true, cacheTtl: 120 } });
  }
  if (res.status === 404) {
    res = env.ASSETS
      ? await env.ASSETS.fetch(mk(SAFE + "/"))
      : await fetch(mk(SAFE + "/"));
  }
  return res;
}
