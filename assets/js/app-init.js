(function () {
  // Header
  window.SiteNav?.renderHeader?.();

  // Aplica prefs de acessibilidade salvas
  const s = window.StorageLayer?.read?.() || {};
  const prefs = s.accessibilityPrefs;
  if (prefs) {
    if (window.Accessibility?.applyPrefs) window.Accessibility.applyPrefs(prefs);
    else {
      document.documentElement.dataset.contrast = prefs.contrast === "high" ? "high" : "normal";
      document.documentElement.dataset.font = prefs.font || "md";
      document.documentElement.dataset.reduceMotion = prefs.reduceMotion ? "true" : "false";
    }
  }

  // Carrega widget de acessibilidade global (CSS + JS) com caminhos relativos por pasta
  function depthPrefix() {
    const p = location.pathname.replace(/\\/g, "/");
    const parts = p.split("/").filter(Boolean);
    const depth = Math.max(0, parts.length - 1);
    return depth ? "../".repeat(depth) : "";
  }

  const prefix = depthPrefix();

  // CSS do widget
  const cssHref = prefix + "assets/css/accessibility-widget.css";
  if (!document.querySelector(`link[href="${cssHref}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = cssHref;
    document.head.appendChild(link);
  }

  // JS do widget
  const jsSrc = prefix + "assets/js/accessibility-widget.js";
  if (!document.querySelector(`script[src="${jsSrc}"]`)) {
    const script = document.createElement("script");
    script.src = jsSrc;
    script.defer = true;
    document.head.appendChild(script);
  }
})();

// ...
const prefs = s.accessibilityPrefs;
if (prefs) {
  if (window.Accessibility?.applyPrefs) window.Accessibility.applyPrefs(prefs);
  else {
    document.documentElement.dataset.contrast = prefs.contrast === "high" ? "high" : "normal";
    document.documentElement.dataset.font = prefs.font || "md";
    document.documentElement.dataset.reduceMotion = prefs.reduceMotion ? "true" : "false";
  }
  // NOVO:
  document.documentElement.dataset.reading = prefs.reading ? "true" : "false";
}
// ...