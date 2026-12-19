# 🏔️ GPS الأطلس — Atlas GPS Maroc

تطبيق ويب مجاني (PWA) لخريطة الأطلس المغربي: كيخدم بالإنترنت وبلا إنترنت،
ويتثبت في التلفون من المتصفح بلا Play Store.

Application web gratuite (PWA) : carte de l'Atlas marocain, en ligne et
hors ligne, installable depuis le navigateur sans Play Store.

## المميزات / Fonctionnalités

- 🗺️ خريطة OpenStreetMap (Leaflet) لجهة مراكش والأطلس الكبير
- 📍 تحديد الموقع بـGPS (كيخدم بلا إنترنت) مع دائرة الدقة
- 🧭 الوجهة والتتبع: اختار قرية ولا اضغط على الخريطة، الطريق كترسم
  (OSRM بالإنترنت، خط مستقيم + مسافة واتجاه بلا إنترنت)، المسافة
  المتبقية وسهم الاتجاه كيتحدثو مباشرة، ووضع «تبّعني» كيوسط موقعك
- 🚶🚗🚲 وسائل النقل: مشي / سيارة / دراجة / طاكسي / حافلة — كل وحدة
  بطريقها ووقتها التقريبي (OSRM foot/bike/driving عبر
  routing.openstreetmap.de؛ الطاكسي والحافلة كيتبعو طريق السيارة مع
  تنبيه: اتفق على ثمن الطاكسي قبل الركوب، ومواقيت الحافلات تأكد
  منها في المحطة)
- 💬 مشاركة الموقع في واتساب: الإحداثيات + رابط Google Maps
- 📴 بلا إنترنت: Leaflet مضمّن محلياً (`vendor/leaflet/`) في الموقع
  وفي APK، فالتطبيق وGPS والمسافة كيخدمو من أول فتح بلا إنترنت.
  صور الخريطة (البلاطات) خاصها تتخزن أول مرة: حرّك الخريطة على
  منطقتك وانت متصل قبل ما تخرج (service worker، حتى 600 بلاطة)
- 🏘️ أماكن جاهزة: مراكش، آيت أورير، أوريكا، إمليل، توبقال، أوكايمدن،
  أسني، أمزميز، آيت بن حدو، ورزازات، دمنات، أوزود
- 🌐 العربية / Français
- ⬇️ قابل للتثبيت في التلفون (PWA)
- 👥 عدّاد زوار وتحميلات باين في صفحة التحميل والتطبيق
  (`counters.js`، خدمة Abacus المجانية): الزيارة كتحسب مرة وحدة في
  الجلسة، والتحميل ملي كيتضغط زر التثبيت. إلا ما جاوباتش الخدمة،
  كيبانو آخر أرقام محفوظة في التلفون. هادو عدّادات بسيطة، ماشي
  Google Analytics — ربط GA4 باقي ما تدارش (pending)
- 💾 آخر موقع كيتسجل في التلفون

## ملاحظة مهمة على الخرائط بلا إنترنت

سياسة OpenStreetMap كتمنع تحميل البلاطات بالجملة. لهذا التطبيق كيخزن
غير البلاطات اللي شفتي فعلاً (حتى 600 بلاطة). للنسخة الكاملة من بعد:
حزم مناطق بصيغة PMTiles من بيانات OSM (Geofabrik) + MapLibre.

> Note : la politique d'OpenStreetMap interdit le téléchargement massif
> de tuiles. L'app ne met en cache que les tuiles consultées (max 600).
> Évolution prévue : packs régionaux PMTiles + MapLibre.

- 🎬 فيديو توضيحي صغير في صفحة التحميل (`promo-video.js`، 20 ثانية
  بالصوت، مضغوط ويتحمل غير ملي يضغط المستخدم على زر التشغيل)


## التحديثات / Mises à jour

- محتوى الويب كيتحدث تلقائياً: التطبيق كيحمّل الموقع الحي، وservice
  worker خدام بـnetwork-first للصفحات والكود (الكاش غير للعمل بلا
  إنترنت)، وملي توصل نسخة جديدة كتعاود الصفحة التحميل بوحدها.
- نسخة APK الأصلية: التطبيق كيقارن نسختو المثبتة مع آخر GitHub
  Release (`update-check.js`)، وإلا كانت نسخة جديدة كيبان بانر فيه
  زر تحميل APK مباشرة. التثبيت فوق القديم كيحافظ على الإعدادات.
  أندرويد ما كيسمحش بالتحديث الصامت خارج Play Store، فخاص ضغطة
  وحدة من المستخدم.
- عند إصدار نسخة جديدة: زيد `versionCode`/`versionName` في
  `android-app/AndroidManifest.xml` و`APP_VERSION` في `MainActivity.java`،
  عاود بني APK، وانشر GitHub Release بوسم `vX.Y.Z` مع `atlas-gps.apk`.

## صفحة التحميل / Page de téléchargement

`landing.html` — صفحة تعريف وتحميل احترافية (hero، مميزات، شرح التثبيت
في أندرويد وآيفون) بالعربية والفرنسية:
https://atlas-gps.pages.dev/landing.html

## التشغيل محلياً / Lancer en local

```bash
cd atlas-gps
python3 -m http.server 8000
# افتح http://localhost:8000
```

GPS والتثبيت كيحتاجو HTTPS (ولا localhost).

## النشر / Déploiement

المشروع ملفات ثابتة فقط (`index.html`, `sw.js`, `manifest.webmanifest`,
`icons/`). ينشر على GitHub Pages ولا Cloudflare Pages بحال مشروع
Hotels Marrakech: كل push على `main` كينشر تلقائياً.

## الربح / Monétisation

مجاني للمستخدمين. الربح المخطط: إعلانات (AdSense من بعد ما تجي الزيارات
ويتقبل الموقع). كاينة بلاصة إعلانية مخصصة في الصفحة.

## من إعداد / Auteur

**Youssef Oumalk** — مراكش، المغرب 🇲🇦
الخريطة © OpenStreetMap contributors
