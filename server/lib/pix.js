const J = (s, o) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json;charset=utf-8" } });

function crc16(s){let crc=0xffff;for(let i=0;i<s.length;i++){crc^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)crc=crc&0x8000?((crc<<1)^0x1021)&0xffff:(crc<<1)&0xffff;}return crc.toString(16).toUpperCase().padStart(4,"0");}

const tlv = (id, v) => id + String(v.length).padStart(2, "0") + v;

const cleanText = (v, max) =>
  String(v || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .trim()
    .toUpperCase()
    .slice(0, max);

const cleanRef = (v) =>
  String(v || "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 25) || "***";

export function buildPixPayload({ key, name, city, amount_cents, ref }) {
  const merchantAccount = tlv("00", "br.gov.bcb.pix") + tlv("01", key);
  const additionalData = tlv("05", cleanRef(ref));
  const amount = (amount_cents / 100).toFixed(2);
  const merchantName = cleanText(name, 25) || "LOJA";
  const merchantCity = cleanText(city, 15) || "SAO PAULO";

  const base =
    tlv("00", "01") +
    tlv("26", merchantAccount) +
    tlv("52", "0000") +
    tlv("53", "986") +
    tlv("54", amount) +
    tlv("58", "BR") +
    tlv("59", merchantName) +
    tlv("60", merchantCity) +
    tlv("62", additionalData) +
    "6304";

  return base + crc16(base);
}

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return J(400, { error: "json" }); }

  const amountCents = Number(b.amount_cents);
  if (!Number.isFinite(amountCents) || amountCents <= 0) {
    return J(422, { error: "amount_cents" });
  }

  let cfg;
  try {
    cfg = await env.STORE.getConfig();
  } catch (e) {
    return J(500, { error: e.message });
  }

  const key = String(cfg?.pix_key || "").trim();
  if (!key) return J(500, { error: "pix_key" });

  const payload = buildPixPayload({
    key,
    name: cfg.pix_name || cfg.brand || "LOJA",
    city: cfg.pix_city || "SAO PAULO",
    amount_cents: amountCents,
    ref: b.ref,
  });

  if (crc16(payload.slice(0, -4)) !== payload.slice(-4)) {
    return J(500, { error: "crc" });
  }

  return J(200, { payload });
}
