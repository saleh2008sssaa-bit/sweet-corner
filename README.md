# Sweet Corner 🍰

متجر حلويات بواجهة عربية RTL — موقع ثابت (HTML واحد) يعمل على Supabase (قاعدة بيانات + مصادقة + Realtime).

- الواجهة: `index.html` (بدون build).
- قاعدة البيانات: `supabase/` (الجداول، سياسات RLS، دالة تسجيل العملاء).
- الأمان: الموقع يستخدم **publishable key** فقط. لا توجد أي secret key في الكود.

## الحسابات
- **العميل**: الاسم + رقم هاتف أردني (07XXXXXXXX) + كلمة مرور. داخلياً يتحول الهاتف إلى `07XXXXXXXX@sweetcorner.app`.
- **الأدمن**: البريد الموجود في جدول `admins`. يضغط «أول مرة؟ أنشئ كلمة مرور للأدمن» من تبويب دخول الإدارة، ثم يؤكد بريده من الرابط.

## النشر (Render Static Site)
- Build Command: *(فارغ)*
- Publish Directory: `.`

## إعدادات في لوحة Supabase بعد النشر
Authentication → URL Configuration: اجعل **Site URL** رابط موقع Render.
اترك **Confirm email** مفعّلاً (يحمي حساب الأدمن).
