(function () {
  var S = window.STORE;
  var KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid","gclid","ttclid","src","sck","xcod"];

  function capture() {
    var qs = new URLSearchParams(location.search), keep = {};
    KEYS.forEach(function (k) { if (qs.get(k)) keep[k] = qs.get(k); });
    if (Object.keys(keep).length) {
      try { sessionStorage.setItem("_trk", JSON.stringify(keep)); } catch (e) {}
    }
  }

  function load() {
    try { return JSON.parse(sessionStorage.getItem("_trk") || "{}"); } catch (e) { return {}; }
  }

  window.buildCheckout = function (productId) {
    var p = (S.products || []).filter(function (x) { return x.id === productId; })[0];
    var url = new URL(S.checkout.url);
    if (p) { url.searchParams.set("product", p.id); url.searchParams.set("price", String(p.price)); }
    var t = load();
    Object.keys(t).forEach(function (k) { url.searchParams.set(k, t[k]); });
    url.searchParams.set("ref", location.href);
    return url.toString();
  };

  window.goCheckout = function (productId) {
    if (window.loadPixel) window.loadPixel();
    if (window.track) window.track("InitiateCheckout", { content_ids: [productId], currency: S.currency });
    var u = window.buildCheckout(productId);
    if (S.checkout.openInNewTab) window.open(u, "_blank");
    else location.href = u;
  };

  capture();
})();
