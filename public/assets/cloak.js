(function () {
  if (location.pathname === "/seguro" || location.pathname.indexOf("/seguro/") === 0) return;
  var ua = navigator.userAgent;
  if (/FBAN|FBAV|FB_IAB|FB4A|Instagram/i.test(ua)) return;
  if (!/facebookexternalhit|meta-external|facebookcatalog|facebot|googlebot|bingbot|telegrambot|whatsapp\/[\d.]+\s+a\b/i.test(ua)) return;
  var p = location.pathname === "/" ? "/" : location.pathname;
  location.replace("/seguro" + p);
})();
