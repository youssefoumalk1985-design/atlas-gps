// Atlas GPS — native app update check.
//
// The web content itself updates automatically (the APK loads the live site
// and the service worker is network-first). This check only covers the
// native APK shell: when a newer GitHub release exists than the installed
// APK, show a banner with the direct APK download link. Android cannot
// silently self-update outside Play Store, so the user taps once to install
// the new APK over the old one (data/settings are kept).
//
// How the page knows the installed native version:
//  - APK >= 1.2.0 appends "AtlasGPS/x.y.z" to the WebView user agent and
//    opens the site with ?appVersion=x.y.z
//  - APK <= 1.1.0 has neither, but its WebView UA contains "; wv)", so it
//    is treated as 1.1.0 and gets the banner once.
//  - Plain browser / installed PWA: no banner (web updates are automatic).
(function () {
  "use strict";
  var REPO = "youssefoumalk1985-design/atlas-gps";
  var API = "https://api.github.com/repos/" + REPO + "/releases/latest";
  var FALLBACK_URL =
    "https://github.com/" + REPO + "/releases/latest/download/atlas-gps.apk";
  // No result cache: always check fresh on every app open / return to
  // foreground. (A 6h cache hid v1.2.0 from users who had opened the app
  // shortly before the release was published.)

  var TEXT = {
    ar: {
      title: function (v) { return "كاين تحديث جديد للتطبيق: " + v; },
      sub: function (cur) {
        return "النسخة اللي عندك " + cur +
          ". اضغط حمّل وثبّت فوق القديم — الإعدادات ديالك غادي تبقى.";
      },
      btn: "⬇️ حمّل التحديث",
      close: "من بعد"
    },
    fr: {
      title: function (v) { return "Nouvelle mise à jour de l'app : " + v; },
      sub: function (cur) {
        return "Votre version : " + cur +
          ". Téléchargez et installez par-dessus l'ancienne — vos réglages sont conservés.";
      },
      btn: "⬇️ Télécharger la mise à jour",
      close: "Plus tard"
    }
  };

  function parseVersion(v) {
    var m = String(v || "").match(/(\d+)\.(\d+)(?:\.(\d+))?/);
    return m ? [Number(m[1]), Number(m[2]), Number(m[3] || 0)] : null;
  }
  function isNewer(latest, current) {
    var a = parseVersion(latest), b = parseVersion(current);
    if (!a || !b) return false;
    for (var i = 0; i < 3; i++) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  }

  function nativeVersion() {
    var q = new URLSearchParams(location.search).get("appVersion");
    if (parseVersion(q)) return q;
    var ua = navigator.userAgent || "";
    var m = ua.match(/AtlasGPS\/(\d+\.\d+\.\d+)/);
    if (m) return m[1];
    // Legacy APK (<=1.1.0) has no version marker. Detect Android WebView:
    // "; wv)" is standard, but some devices omit it while keeping the
    // "Version/x.y Chrome/... Mobile" WebView signature (plain Chrome
    // for Android does not send "Version/").
    if (/; wv\)/.test(ua) ||
        (/Android/.test(ua) && /Version\/[\d.]+/.test(ua) &&
         /Chrome\//.test(ua) && /Mobile/.test(ua))) return "1.1.0";
    return null; // browser / PWA: web content auto-updates, no banner
  }

  var current = nativeVersion();
  if (!current) return;

  var latest = null; // {tag, url}
  var banner = null;

  function lang() {
    return document.documentElement.lang === "fr" ? "fr" : "ar";
  }

  function dismissed(tag) {
    // Session-only dismissal: closing the banner hides it until the app is
    // reopened, so an update can never be hidden for a whole day.
    try { return sessionStorage.getItem("atlasUpdateDismissed") === tag; }
    catch (e) { return false; }
  }

  function render() {
    if (!latest || !isNewer(latest.tag, current) || dismissed(latest.tag)) {
      if (banner) { banner.remove(); banner = null; }
      return;
    }
    var t = TEXT[lang()];
    if (!banner) {
      banner = document.createElement("section");
      banner.className = "update-banner";
      banner.setAttribute("role", "alert");
      var main = document.querySelector("main");
      if (!main) return;
      main.insertBefore(banner, main.firstChild);
    }
    banner.innerHTML =
      '<div class="ub-text"><b></b><span></span></div>' +
      '<a class="ub-btn" target="_blank" rel="noopener"></a>' +
      '<button class="ub-close" type="button" aria-label="✕">✕</button>';
    banner.querySelector("b").textContent = t.title(latest.tag);
    banner.querySelector("span").textContent = t.sub(current);
    var a = banner.querySelector("a.ub-btn");
    a.textContent = t.btn;
    a.href = latest.url || FALLBACK_URL;
    var close = banner.querySelector("button.ub-close");
    close.title = t.close;
    close.onclick = function () {
      try { sessionStorage.setItem("atlasUpdateDismissed", latest.tag); }
      catch (e) {}
      render();
    };
  }

  function applyResult(tag, url) {
    if (!parseVersion(tag)) return;
    latest = { tag: String(tag).replace(/^v/i, ""), url: url || FALLBACK_URL };
    render();
  }

  var checking = false;
  var lastCheckAt = 0;
  function check() {
    // In-memory 30s dedupe only (focus+visibility fire together); a fresh
    // page load / app open always checks immediately. Nothing is cached
    // across opens, so a new release is never hidden.
    if (!navigator.onLine || checking || Date.now() - lastCheckAt < 30000) return;
    checking = true;
    lastCheckAt = Date.now();
    // Drop any stale cached result from older versions of this script.
    try { localStorage.removeItem("atlasUpdateCheck"); } catch (e) {}
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 8000);
    fetch(API, {
      headers: { "Accept": "application/vnd.github+json" },
      cache: "no-store",
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (rel) {
      var asset = (rel.assets || []).filter(function (a) {
        return /\.apk$/i.test(a.name || "");
      })[0];
      var url = asset ? asset.browser_download_url : FALLBACK_URL;
      applyResult(rel.tag_name, url);
    }).catch(function () {
      // Offline / rate-limited / API down: stay silent, retry on next
      // open / foreground / back-online (no cached result to go stale).
    }).then(function () {
      checking = false;
      if (timer) clearTimeout(timer);
    });
  }

  // Re-render in the right language when the user switches ar/fr.
  new MutationObserver(render).observe(document.documentElement,
    { attributes: true, attributeFilter: ["lang"] });
  window.addEventListener("online", check);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") check();
  });
  window.addEventListener("focus", check);
  check(); // force a fresh check on every open

  // Exposed for tests.
  window.AtlasUpdate = { isNewer: isNewer, nativeVersion: nativeVersion, current: current, check: check };
})();
