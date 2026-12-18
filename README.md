# Serving You Always

صفحهٔ معرفی زمین تنیس، همراه با حساب مشتری و رزرو ساعت.

## صفحات

- `index.html` صفحهٔ اصلی
- `account.html` ثبت‌نام، ورود و پروفایل (نام، ایمیل، رمز)
- `reserve.html` روزها و ساعت‌های رزرو؛ بدون ورود باز نمی‌شود

حساب و رزروها در `localStorage` همین مرورگر ذخیره می‌شوند.

## اجرا

```bash
npm install
npm run build
```

بعد `index.html` را در مرورگر باز کنید، یا یک سرور محلی بگیرید:

```bash
python3 -m http.server 8955
```

برای تغییر کلاس‌های Tailwind:

```bash
npm run dev
```
