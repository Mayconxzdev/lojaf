(function (w) {
  function getParam(k) {
    if (!k) return null;
    var params = new URLSearchParams(w.location.search);
    return params.get(k);
  }

  function brl(v) {
    var n = Number(v);
    if (!isFinite(n)) n = 0;
    return n
      .toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
      .replace(/\u00a0/g, " ");
  }

  function byId(id) {
    if (!w.STORE || !Array.isArray(w.STORE.products)) return null;
    for (var i = 0; i < w.STORE.products.length; i++) {
      if (w.STORE.products[i] && w.STORE.products[i].id === id) {
        return w.STORE.products[i];
      }
    }
    return null;
  }

  function slugify(s) {
    return String(s == null ? "" : s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  w.getParam = getParam;
  w.brl = brl;
  w.byId = byId;
  w.slugify = slugify;
})(window);
