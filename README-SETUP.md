# حزمة مشروع: سكاشن التعاون الزراعي (جاهزة لـ Codemagic و Android — أوفلاين بالكامل)

تم تجهيز وتصدير هذا المشروع بالكامل للعمل **بدون اتصال بالإنترنت 100%** (جميع المواد، المراجعات، الرسومات التوضيحية، الخطوط العربية المدمجة، والقارئ الصوتي عبر محرك صوت نظام الأندرويد الأصلي `@capacitor-community/text-to-speech`)، مع ملف البناء السحابي **`codemagic.yaml`** لبناء ملف الـ **APK** تلقائياً على منصة **Codemagic**.

---

## 1. البناء التلقائي لملف APK عبر Codemagic (بدون Android Studio)

1. فك الضغط عن الملف المحمّل (`sakashin-agri-coop-codemagic.zip`).
2. ارفع جميع الملفات (بما فيها `codemagic.yaml` و `capacitor.config.json`) إلى مستودع **GitHub** أو **GitLab** أو **Bitbucket**.
3. افتح حسابك في **[codemagic.io](https://codemagic.io)** واضغط **Add application** ثم اختر المستودع.
4. سيتعرف Codemagic تلقائياً على ملف **`codemagic.yaml`** ووركفلو **`Build Android APK (Capacitor)`**.
5. اضغط **Start new build**، وسيقوم Codemagic تلقائياً بـ:
   - تثبيت الحزم وبناء المشروع (`npm install --legacy-peer-deps && npm run build`)
   - إنشاء مشروع الأندرويد عبر Capacitor (`npx cap add android && npx cap sync android`)
   - إضافة صلاحية اكتشاف محرك صوت نظام الأندرويد في `AndroidManifest.xml` (لأندرويد 11 فأحدث) بدون الحاجة لأي صلاحية إنترنت
   - استخراج ملف التثبيت **`app-debug.apk`** في قسم **Artifacts** لتنزيله مباشرة على هاتفك!

---

## 2. ميزة صوت نظام الأندرويد (Native Android System TTS)

- يستخدم التطبيق إضافة `@capacitor-community/text-to-speech` عند تشغيله كتطبيق أندرويد للربط المباشر مع **محرك الصوت المثبت في نظام هاتفك** (Google Speech / Samsung TTS).
- يمكن للتحكم المصغر اختيار «صوت النظام الافتراضي» أو التبديل بين الأصوات العربية المثبتة في إعدادات هاتفك.
- تأكد من تفعيل اللغة العربية في: **إعدادات الهاتف ← الإدارة العامة / النظام ← اللغة والإدخال ← تحويل النص إلى كلام**.

---

## 3. التشغيل المحلي أو البناء اليدوي عبر Android Studio

```bash
npm install --legacy-peer-deps
npm run dev
```

وللبناء اليدوي على جهازك:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
