(function () {
  var S = window.STORE;
  function consent() { try { return localStorage.getItem("_consent") === "yes"; } catch (e) { return false; } }

  window.loadPixel = function () {
    if (!S.pixelId || window._pxLoaded) return;
    window._pxLoaded = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
    (window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", S.pixelId);
    fbq("track", "PageView");
  };

  window.track = function (name, data, eventID) {
    if (!window.fbq) return;
    fbq("track", name, data || {}, eventID ? { eventID: eventID } : undefined);
  };

  window.trackOnce = function (name, data) {
    var key = "_ev_" + name + "_" + (data && data.content_ids ? data.content_ids[0] : "");
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch (e) {}
    window.track(name, data);
  };

  window.acceptConsent = function () {
    try { localStorage.setItem("_consent", "yes"); } catch (e) {}
    var b = document.getElementById("consent-bar"); if (b) b.remove();
    window.loadPixel();
  };

  if (consent() || !S.consentRequired) window.loadPixel();
})();
