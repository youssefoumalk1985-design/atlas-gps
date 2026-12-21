<div align="center">

# 🏔️ GPS الأطلس — Atlas GPS Maroc

**تطبيق GPS مجاني لمراكش والأطلس الكبير — ناطق بالدارجة، خريطة أقمار اصطناعية، وبلايص الطريق**

[![Live App](https://img.shields.io/badge/🌐_Live_App-atlas--gps.pages.dev-16A34A?style=for-the-badge)](https://atlas-gps.pages.dev)
[![Download](https://img.shields.io/badge/⬇️_Download-landing.html-D4A017?style=for-the-badge)](https://atlas-gps.pages.dev/landing.html)
[![APK](https://img.shields.io/badge/📱_Android_APK-v1.3.0-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/youssefoumalk1985-design/atlas-gps/releases/latest/download/atlas-gps.apk)
[![Free](https://img.shields.io/badge/💯_Free-No_Account-2563EB?style=for-the-badge)](https://atlas-gps.pages.dev/landing.html)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)

| 📍 GPS بلا إنترنت | 🔊 ناطق بالدارجة | 🛰️ أقمار اصطناعية | ☕ بلايص الطريق |
|---|---|---|---|
| تحديد الموقع والمسافة | دور يمين / يسار / كمل نيشان | Esri World Imagery | مقاهي، مساجد، استراحة، بنزين |

</div>

---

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
- 🔊 الناطق (v1.3.0): توجيه صوتي بالدارجة/الفرنسية من خطوات OSRM
  (دور على اليمين/اليسار، كمّل نيشان، رونبوان…) مع تنبيه قبل المنعطف
  وعند الوصول، وزر تشغيل/إسكات محفوظ
- ⚠️ تنبيه الخروج على الطريق: إلا بعدتي على الطريق أكثر من 80م
  (45م في المشي) كيبان تنبيه أحمر + صوت + اهتزاز، والطريق كتعاود
  تتحسب تلقائياً
- ☕🕌🌳 بلايص قراب ليك: مقهى / مسجد / بلاصة استراحة من
  OpenStreetMap (Overpass API، خاصها الإنترنت)، مرتبة بالمسافة،
  والضغط عليها كيوليها وجهتك
- 🔔 بلايص في الطريق: مقاهي ومساجد واستراحات وبنزين وحوانيت
  وصيدليات على طول الطريق (حتى 600م منها)، لائحة بالمسافة
  المتبقية لكل وحدة، وتنبيه (بانر + صوت + اهتزاز) قبل الوصول
  ليها بـ600م (250م في المشي)، مع زر تشغيل/إسكات التنبيهات
- 🛰️ خريطة الأقمار الاصطناعية (Esri World Imagery) بزر تبديل
  خريطة/أقمار محفوظ؛ البلاطات المشاهدة كتتخزن بلا إنترنت بحال OSM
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
  كيبانو آخر أرقام محفوظة في التلفون. Google Analytics (GA4) مربوط أيضاً لإحصائيات الزيارات المجهولة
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

**Youssef Oumalk** — مطور ويب، مراكش، المغرب 🇲🇦

[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/212669731146)
[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white)](https://www.facebook.com/share/1JDUCKpXop/)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/hotelsmarrakech)
[![Patreon](https://img.shields.io/badge/Patreon-FF424D?style=flat-square&logo=patreon&logoColor=white)](https://www.patreon.com/c/HotelsMarrakech)
[![Hotels Marrakech](https://img.shields.io/badge/🏨_Hotels_Marrakech-Live-D4A017?style=flat-square)](https://hotels-marrakech.pages.dev)

الخريطة © OpenStreetMap contributors · صور الأقمار © Esri World Imagery
