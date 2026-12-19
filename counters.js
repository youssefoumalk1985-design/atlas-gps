/* Atlas GPS — visitor & download counters.
   Free counter API: Abacus (https://abacus.jasoncameron.dev).
   - "visits"    : +1 once per browser session (landing or app, not both).
   - "downloads" : +1 once per session when an install button is clicked.
   Fallback: if the API is unreachable/offline, the last known numbers
   saved on this phone are shown instead of an error.
   Note: these are simple public counters, not Google Analytics
   (GA4 setup is still pending — see README). */
"use strict";
(function () {
  var NS = "atlas-gps-youssefoumalk-pages-dev";
  var API = "https://abacus.jasoncameron.dev";
  var LABELS = {
    ar: { visits: "زائر دخل", downloads: "حمّل التطبيق" },
    fr: { visits: "visiteurs", downloads: "installations" }
  };
  var values = { visits: null, downloads: null };

  function lang() {
    return document.documentElement.lang === "fr" ? "fr" : "ar";
  }
  function fmt(n) {
    return n == null ? "—" : Number(n).toLocaleString("en-US");
  }
  function render() {
    var t = LABELS[lang()];
    document.querySelectorAll("[data-counter-value]").forEach(function (el) {
      el.textContent = fmt(values[el.getAttribute("data-counter-value")]);
    });
    document.querySelectorAll("[data-counter-label]").forEach(function (el) {
      el.textContent = t[el.getAttribute("data-counter-label")] || "";
    });
  }
  function loadCached() {
    try {
      var saved = JSON.parse(localStorage.getItem("atlasCounters") || "null");
      if (saved) {
        if (typeof saved.visits === "number") values.visits = saved.visits;
        if (typeof saved.downloads === "number") values.downloads = saved.downloads;
      }
    } catch (e) {}
  }
  function saveCached() {
    try { localStorage.setItem("atlasCounters", JSON.stringify(values)); } catch (e) {}
  }
  function call(action, key) {
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 5000) : null;
    return fetch(API + "/" + action + "/" + NS + "/" + key, {
      signal: ctrl ? ctrl.signal : undefined,
      keepalive: true,
      cache: "no-store"
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      if (res.status === 404) return { value: 0 }; /* counter not created yet */
      if (!res.ok) throw new Error("counter http " + res.status);
      return res.json();
    }).then(function (data) {
      if (data && typeof data.value === "number") {
        values[key] = data.value;
        saveCached();
        render();
      }
      return values[key];
    }).catch(function () {
      if (timer) clearTimeout(timer);
      render(); /* fallback: last known numbers (or —) */
      return values[key];
    });
  }
  function oncePerSession(flag) {
    try {
      if (sessionStorage.getItem(flag)) return false;
      sessionStorage.setItem(flag, "1");
      return true;
    } catch (e) { return true; }
  }

  loadCached();
  render();

  /* Count this visit once per session, whichever page opens first. */
  call(oncePerSession("atlasVisitCounted") ? "hit" : "get", "visits");
  /* Downloads: just read the current total on load. */
  call("get", "downloads");

  function countDownload() {
    if (oncePerSession("atlasDownloadCounted")) {
      call("hit", "downloads");
    } else {
      call("get", "downloads");
    }
  }
  ["installBtn", "installBtn2", "installBtn3"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", countDownload);
  });

  /* Keep labels in sync when the page language switches. */
  if ("MutationObserver" in window) {
    new MutationObserver(render).observe(document.documentElement,
      { attributes: true, attributeFilter: ["lang"] });
  }

  window.AtlasCounters = { countDownload: countDownload, refresh: render };
})();
