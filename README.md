# نور القرآن للأطفال — بناء تطبيق أندرويد (بدون Netlify)

## المتطلبات على حاسوبك
1. Node.js (النسخة LTS) من nodejs.org
2. Android Studio من developer.android.com/studio (يتضمن JDK)

## الأوامر (من داخل مجلد المشروع)
```
npm install
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli @capacitor/assets
npm run build
npx cap add android
npx capacitor-assets generate --android
npx cap sync android
npx cap open android
```

## في Android Studio
انتظر انتهاء Gradle Sync، ثم:
Build ← Generate Signed App Bundle / APK ← Android App Bundle ← Create new keystore ← أكمل ← release.
الملف الناتج: android/app/release/app-release.aab

احتفظ بملف keystore وكلمة مروره في مكانين آمنين. ضياعهما يمنع تحديث التطبيق.

## قبل النشر
- غيّر `appId` في `capacitor.config.json` إلى معرّف فريد خاص بك (مثل com.اسمك.noorquran). لا يمكن تغييره بعد النشر.
- عدّل `public/privacy.html` وضع بريدك، واستضفه في رابط عام (مطلوب في Play Console).
