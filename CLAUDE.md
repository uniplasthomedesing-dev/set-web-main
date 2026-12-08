# CLAUDE.md — UNIPLAST store handoff

## هوية المشروع (لا تعتمد على المسار)
- هذا هو مشروع **UNIPLAST**، متجر فرنسي الواجهة يعمل على **React + TypeScript + Vite + pnpm** مع **Netlify Functions + Netlify Blobs** للواجهة والـAPI والحفظ.
- اسم Claude-Mem لهذا المشروع: `set-web`. اعتبر كل جلسات `set-web-*` هي نفس المشروع.
- المسار الحالي قد يتغيّر؛ لا تعتمد عليه كمعرف. عرّف المشروع بوجود:
  - `package.json` structure مع `"name": "uniplast-store"` و`"packageManager": "pnpm@11.25.0"`.
  - `netlify.toml` بجانب `package.json`.
  - `src/Storefront.tsx`, `src/Experience.tsx`, `src/styles.css`, `server/`, `netlify/functions/`.
- إذا تغيّر المسار أو اسم المجلد، فهو **نفس المشروع**؛ لا تنشئ مشروعاً جديداً ولا تفقد السياق.
- هذا الملف نفسه `CLAUDE.md` يجب أن يبقى في جذر المشروع وينتقل معه.

## صلاحية الحماية (Guardian)
- المالك منح هذا المساعد صلاحية **الحفاظ على المشروع** ضمن Claude-Mem `set-web`: يُعامل كأصل محمي، ويُسمح باتخاذ إجراءات حماية قابلة للعكس عند الحاجة.
- لا تُطبّق أقفال نظام ملفات شاملة (قراءة فقط، منع DELETE، إخفاء) تلقائياً؛ فهي تعيق البناء والاختبارات والتعديلات المستقبلية، وتُطبّق فقط بطلب صريح أو عند خطر فعلي وبطريقة قابلة للفك.
- هذه الصلاحية **لا تلغي** قاعدة «لا Commit/Push/Publish إلا بطلب صريح»، ولا موافقة المالك على الحذف أو الإجراءات المالية أو التعديلات الخارجية أو تعديل `.claude-mem/settings.json`.
- الحكم يتبع المشروع لا المجلد؛ إذا تغيّر المسار أو أُعيد ربطه بـGitHub/Netlify يبقى سارياً لأن التعريف بمحتواه.

## قواعد صارمة
- نطاق الجلسة: عند العمل في سياق `set-web` اعتبر الحديث مخصصاً لموقع أونيبلاست فقط؛ إن جاء طلب ترجمة أو أي موضوع خارج الموقع، ذكّر المالك بأن هذه الجلسة مخصصة للموقع وانتظر تأكيداً صريحاً للخروج منه.
- **لا Commit / Push / Netlify Publish / Deploy** إلا بطلب صريح. المالك يرفع بنفسه: «من يرفع قلي فقط انتهيت».
- لا تعديل يدوي لـ`dist`، `dist-netlify`، `server/generated`، أو Netlify Blobs. Netlify يعيد البناء من المصدر.
- لا تلمس تنسيق ورقة الطباعة/الفواتير أبداً.
- الأسعار تُحسب في الخادم؛ حافظ على IDs والصور والأوزان و`integer cents`. لا تضع أسعاراً في حزم الواجهة العامة.
- لا تكتب أو تحفظ كلمات مرور/أكواد/مفاتيح في الملفات أو الدردشة. لا توجد كلمة مرور/PIN معروفة حالياً.
- لا تضع متغيرات سرية في GitHub أو في متغيرات تبدأ بـ`VITE_`.
- claude-mem كان متوقفاً بسبب `Gemini auth error (status 403)` منذ `2026-11-21T12:42:12.269Z`، لكن `save_memory` و`work_state_write` يعملان الآن. لا تعِد تشغيل الـworker دون طلب.
- فضّل إعادة تسمية النص عبر دوال العرض على تعديل البيانات المحفوظة، لأن بيانات Netlify تبقى بعد إعادة النشر.

## البنية والملفات المهمة
- `src/Storefront.tsx`: الهيدر، قائمة الهاتف، `Catalogue`، `Collections`، صفحة PDF، الفوتر، ونصوص الواجهة العامة. يستورد `publicLabel` من `Experience.tsx`.
- `src/Experience.tsx`: السلايدر، `AboutSection`، `SuggestionBanner`، ودالة `publicLabel()` التي تنظّف النصوص القادمة من الإعدادات: `Catalogue/Catalogues` → `Produits`، `catalogue/catalogues` → `produits`، `Collection/Collections` → `Famille/Familles`، `collection/collections` → `famille/familles`.
- `src/styles.css`: التنسيق النهائي لقائمة الهاتف وتنبيه الباليطة.
- `src/Dialogs.tsx`: تنبيه `Attention achat par palette` في سطر واحد بعد حقل العداد `Field` وفوق `quantity-breakdown`.
- `src/domain.ts`: `activeDiscount`, `isPromotion`, `rankProducts`, `isNewProduct`, `palletCartonsFor`, `maxPallets`, `palletRows`.
- `src/types.ts` و`supabase/migrations/001_store.sql` و`supabase/migrations/006_pallet_settings.sql`: حقول `pallet_enabled?: boolean` و`pallet_cartons?: number | null`.
- `src/data/pallets.json` و`src/palletData.ts`: 363 صف باليطة؛ المطابقة بالـ`id` ثم `barcode` ثم `code`. 306 منتجات مرتبطة، 44 منتجاً بلا باليطة، 12 صفاً بلا مطابقة أكيد.
- `netlify.toml`: command = `pnpm run build:netlify`، publish = `dist-netlify`، functions = `netlify/functions`، Node 24.
- README و`docs/NETLIFY-FR.md` و`docs/DEPLOYMENT-STATUS.md`: مراجع النشر والحالة.

## قرارات الواجهة المعتمدة
- التخفيضات: `isPromotion = show_offer && activeDiscount`. `offer_title` ظاهر، السعر القديم مشطوب، الوفر في السلة، عمود `Promotion` في الإدارة، حد `offer_title` = 150، وتفريغ بيانات العرض عند إلغائه.
- الثيم: `uniplast.storefront-theme.v1`، زخارف موسمية، و`Champs affichés` في الإدارة.
- `Nouveautés` مستقل عن `famille/saison/favoris/q/maximum`؛ عائلة `kind === "new"` مخفية من الرئيسية والفلاتر؛ كتلة واحدة بعنوان `Les nouveautés` في الرئيسية مع تنظيف URL.
- الباليطة: زر `PALETTE`، `maxPallets`، `palletRows`، و`Version palettes` في الطباعة.
- صفحة `#/collections` عنوانها `Familles`، eyebrow `LES PRODUITS UNIPLAST`، ولا تظهر كلمة `collections` للزائر.
- لا توجد كلمة `catalogue` أو `collections` في النصوص العامة؛ المسارات الداخلية `/catalogue` والمعرّفات مثل `catalog_pdf_title` و`customerCatalogueFilter` و`catalogueOrder` تُترك كما هي.
- نصوص عامة مهمة: `Tous les produits` (تبقى)، `Familles`، `Voir toutes les familles →`، `PDF des produits`، `Nos produits`، `Les produits`، `Produits sur mesure`، `Produits UNIPLAST`.

## قائمة الهاتف النهائية
- زر الثلاث نقاط يفتح منسدلة ملتصقة بحافة الهاتف: `left: 0`، `top: 100%`، `width: 4.5cm` (170px)، `min-height: 13cm` (491px)، `max-height: 17cm` (643px).
- لا scrim، لا قفل سكرول، لا box-shadow، لا border-radius، لا transform عائم. الهيدر والicons يبقون ظاهرين.
- خط العناصر 13px وارتفاع الصف 44px؛ خط العائلات 12px وارتفاع الصف 34px؛ الأيقونات 16px والشارة 10px.
- العناصر: `Accueil`, `Tous les produits`, `Familles`, `Promotions`, `Mes favoris`, `Qui sommes-nous ?`, `Contact`, `PDF des produits`, `Fermer`.
- `Familles` تتوسع أسفل `Tous les produits` باسم: `Rangement & Boîtes`, `Cuisine`, `Chaises et Tables`, `Salle de bain & Lavage`, `Enfant`, `pique-nique`, `🌿 Jardin`.
- رابط `Voir toutes les familles →` يذهب إلى `#/collections`. اختيار عائلة يغلق القائمة وينتقل إلى `#/catalogue?famille=...`؛ الإغلاق يتم أيضاً بـ`Fermer` أو `Escape` أو `pointerdown` خارجاً.

## أدوات الجهاز المساعدة (بيئة لا تعديل مشروع)
- مثبّتة على الجهاز بتاريخ 2026-11-23 لمساعدة العمل على UNIPLAST؛ حُفظت أيضاً في الذاكرة العامة لـClaude-Mem:
  - أساسيات: `winget 1.29.380`, `Python 3 3.15.2 (+ 3.14.8)`, `Git 2.56.0.windows.3`, `Node.js LTS 24.22.1`, `VS Code 1.147.0`, `7-Zip 26.06`.
  - جداول/بيانات: `pandas 3.1.1`, `openpyxl 3.1.5`, `XlsxWriter 3.3.4`, `python-docx 1.2.0`, `chardet 7.7.0`.
  - PDF/صور/OCR: `pdfplumber 0.11.11`, `PyMuPDF 1.28.2`, `Tesseract 5.4.0.20240606 + ara/fra`, `Pillow 13.0.0`, `ImageMagick 7.1.2-36 Q16-HDRI`, `FFmpeg 9.1 full_build`, `Ghostscript 10.08.0`, `Inkscape 1.4.4`, `GIMP 3.2.6`.
  - تشخيص/بحث ملفات: `Sysinternals Suite 2026-10-15`, `CrystalDiskInfo 9.9.5`, `HWiNFO 8.60-6120`, `Everything 1.4.1.1032`.
- Ghostscript من رابط Artifex الرسمي وSysinternals بتحميل مباشر لأن winget فشل؛ Tesseract احتاج إعادة محاولة وGIMP شُغّل بمثبّت رسمي مرفوع.
- تُستخدم هذه الأدوات عند الحاجة لملفات الكتالوج/PDF والصور والـOCR والجداول؛ تثبيتها ليس تعديلاً في المستودع ولا يمنح صلاحية Commit/Push.

## آخر تحقق معروف
- `corepack pnpm run check` نجح.
- `corepack pnpm test`: 52/52.
- `corepack pnpm run test:ui`: 5/5.
- جولات سابقة ناجحة: `test:database` 23، `test:local` 24، `test:netlify` 49.
- `corepack pnpm run build:netlify` نجح.
- CDP على عرض 393px: الهيدر ظاهر، `bodyOverflow: ""`، القائمة `x0 y148 w170 h491`، عند فتح العائلات `h643 scrollH743`، `scrim=false`، اختيار عائلة يغلق القائمة، وكل صفحات الفحص `oldWord=false` (لا `catalogue/collections` ظاهرة).
- سكربتات CDP كانت في `C:\Users\hp\AppData\Local\Temp\opencode\`؛ قد تختفي، أعد إنشائها عند الحاجة ولا تعتمد على مسارها.

## ربط المشروع بـ GitHub ثم بـ Netlify (من الصفر)

### 1) ربط المجلد المحلي بـ GitHub
- في GitHub أنشئ **New repository** فارغاً تماماً: بلا README ولا `.gitignore` ولا license. مثلاً الاسم `UNIPLAST31`.
- افتح جذر المشروع: المجلد الذي يحتوي مباشرة على `package.json` و`netlify.toml` و`src` و`server`. لا تدخل في مجلد فرعي مزدوج.
- من سطر الأوامر في هذا الجذر:
  ```sh
  git init -b main
  git remote add origin https://github.com/<OWNER>/<REPO>.git
  git add .
  git commit -m "Initial UNIPLAST"
  git push -u origin main
  ```
- إذا كان المستودع موجوداً أصلاً استعمل `git remote set-url origin <URL>` بدل `add`. تحقق بـ`git remote -v` و`git status --short`.
- في GitHub Desktop البديل: **Add → Add existing repository** واختر الجذر، ثم **Publish repository** واختر Owner/Name، ولا تنشئ مجلداً إضافياً داخله.
- لا ترفع `.uniplast-data` أو أي مفتاح/كلمة مرور أو `.env`. `dist` و`dist-netlify` و`server/generated` مُهملة ولا ترفع يدوياً.

### 2) ربط GitHub بـ Netlify
- في Netlify: **Add new site → Import an existing project → GitHub**، ووافق على الوصول، ثم اختر المستودع والفرع `main`.
- الإعدادات تُقرأ تلقائياً من `netlify.toml`:
  - Base directory: فارغ/جذر المشروع.
  - Build command: `pnpm run build:netlify`.
  - Publish directory: `dist-netlify`.
  - Functions directory: `netlify/functions`.
  - Node.js: `24`.
- في **Site settings → Environment variables** أضف:
  - `AWS_LAMBDA_JS_RUNTIME=nodejs24.x`
  - `UNIPLAST_SETUP_KEY` سري بطول 24–256 حرفاً، ولا يوضع في GitHub ولا في متغير `VITE_*`.
- اضغط **Deploy site** وانتظر ظهور **Published**. رفع `dist` وحده لا يشغّل Functions ولا قاعدة البيانات.

### 3) كيف يعمل وكيف يتحدّث
- التعديلات المحلية تُحفظ في الملفات فقط. حتى تظهر على الموقع الحي يجب: `Commit → Push` إلى `main`.
- عند Push يرسل GitHub إشعاراً إلى Netlify؛ Netlify ينفّذ البناء، يحزم `netlify/functions`، ينشر `dist-netlify` على CDN، ويبقي بيانات **Blobs** كما هي.
- بعد **Published** حدّث الصفحة مرة واحدة (Hard refresh). عند أول تثبيت افتح **Espace de gestion**، أدخل `UNIPLAST_SETUP_KEY` واختر كلمة مرور مسؤول من 12–128 حرفاً. بعدها تُطلب كلمة المرور فقط. الزبائن يُضافون من **Clients agréés** بالهاتف ورمز من ستة أرقام.
- التعديلات التي تجريها من الإدارة (أسعار، صور، طلبات) تُحفظ في Blobs وتبقى بعد إعادة نشر البرنامج؛ لا تستورد قاعدة كمبيوتر فوق الموقع ولا تُعيد زرع الكتالوج الابتدائي.
- للتحقق افتح `/api/local/health`؛ المتوقع JSON فيه `ok: true` و`storage: "netlify-blobs"`. إن ظهر HTML أو 404 فالإعدادات/الفرع خاطئة أو Functions غير منشورة؛ راجع `netlify.toml` وسجلات البناء. إن ظهر 503 راجع سجلات دالة `shop` والوصول إلى Blobs.
- إذا تغيّر مسار المشروع أو اسم المستودع: حدّث `git remote set-url` في المحلي، وأعد **Import from Git** في Netlify إذا لزم؛ هو نفس المشروع لأن `package.json` و`netlify.toml` و`src/Storefront.tsx` موجودة.
- المالك وحده ينفّذ Commit/Push/Publish؛ المساعد لا يفعل ذلك إلا بطلب صريح.

### الحالة السابقة للمستودع
- آخر remote معروف كان `https://github.com/uniplasthomedesing-dev/set-web.git` على الفرع `main`؛ قد يتغيّر إذا أعاد المالك الربط من الصفر، لا تعتمد عليه كمعرف.

## حالة التسليم عند آخر فحص
- الفرع `main`؛ التعديلات غير الملتزمة كانت `src/styles.css` وهذا الملف `CLAUDE.md` جديد. لا تلتزمها إلا بطلب صريح.
- كل قوائم `set-web-*` في work_state مغلقة/منجزة؛ المتبقي على المالك هو الرفع/النشر فقط.
- لا تفترض أن غياب الذاكرة يعني فقدان السياق: هذا الملف هو المرجع الثابت المستقل عن المسار.
