# بوم‌یار | Boomyar

**سامانه هوشمند مدیریت ساختمان**

بوم‌یار یک پلتفرم نرم‌افزاری برای مدیریت یکپارچه ساختمان‌هاست که با هدف ساده‌سازی ارتباط میان مدیران و ساکنان، مدیریت امور مالی و پیگیری درخواست‌های خدماتی ساختمان توسعه داده می‌شود.

## 🎯 اهداف پروژه

- دیجیتالی‌سازی فرآیندهای مدیریت ساختمان
- ایجاد ارتباط مؤثر میان مدیران و ساکنان
- شفاف‌سازی وضعیت مالی و هزینه‌های ساختمان
- ثبت و پیگیری درخواست‌های تعمیر و نگهداری
- کاهش فرآیندهای دستی و کاغذی

## ✨ امکانات و ماژول‌ها

ساختار پروژه به‌صورت ماژولار طراحی شده و شامل بخش‌های زیر است:

| ماژول | کاربرد |
|---|---|
| Accounts | مدیریت کاربران و حساب‌های کاربری |
| Buildings | مدیریت ساختمان، بلوک، طبقات و واحدها |
| Residents | مدیریت ساکنان و عضویت در واحدها |
| Finance | مدیریت شارژ، بدهی‌ها و امور مالی |
| Payments | مدیریت پرداخت‌ها |
| Maintenance | ثبت و پیگیری درخواست‌های تعمیرات |
| Notifications | مدیریت اعلان‌ها و اطلاع‌رسانی |
| Announcements | انتشار اطلاعیه‌های ساختمان |
| Documents | مدیریت اسناد و مدارک |
| Facilities | مدیریت امکانات ساختمان |
| Polls | نظرسنجی |
| Reports | گزارش‌گیری |
| Security | امکانات امنیتی |
| Subscriptions | مدیریت اشتراک‌ها |
| Audit | ثبت رویدادها و سوابق فعالیت |
| Core | قابلیت‌های اصلی سیستم |

## 🛠 فناوری‌های مورد استفاده

### Backend
- Python 3.13
- Django 5.2
- Django REST Framework
- PostgreSQL
- Django CORS Headers

### Frontend
- React
- Vite
- JavaScript
- Bootstrap

> توسعه و تکمیل رابط کاربری Frontend در برنامه پروژه قرار دارد.

## 📁 ساختار پروژه

```text
Boomyar/
│
├── backend/
│   ├── apps/
│   │   ├── accounts/
│   │   ├── buildings/
│   │   ├── residents/
│   │   ├── finance/
│   │   ├── payments/
│   │   ├── maintenance/
│   │   ├── notifications/
│   │   ├── announcements/
│   │   ├── documents/
│   │   ├── facilities/
│   │   ├── polls/
│   │   ├── reports/
│   │   ├── security/
│   │   ├── subscriptions/
│   │   ├── audit/
│   │   └── core/
│   │
│   ├── config/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── create_database.py
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ راه‌اندازی Backend

### پیش‌نیازها

- Python 3.13
- PostgreSQL 14 یا بالاتر
- Git

### 1. دریافت پروژه

```bash
git clone https://github.com/pouyakhalili81/Boomyar.git
cd Boomyar
```

### 2. ساخت محیط مجازی

```bash
cd backend
python -m venv venv
```

فعال‌سازی محیط مجازی در Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 3. نصب وابستگی‌ها

```bash
python -m pip install -r requirements.txt
```

### 4. تنظیم متغیرهای محیطی

فایل نمونه را کپی کنید:

```powershell
Copy-Item .env.example .env
```

سپس اطلاعات دیتابیس و تنظیمات محیطی را در فایل `.env` وارد کنید.

### 5. اجرای Migrationها

```bash
python manage.py migrate
```

### 6. بررسی وضعیت پروژه

```bash
python manage.py check
```

### 7. اجرای سرور توسعه

```bash
python manage.py runserver
```

سرور توسعه Django به‌صورت پیش‌فرض در آدرس زیر در دسترس خواهد بود:

`http://127.0.0.1:8000/`

## 🔐 امنیت

- اطلاعات حساس در فایل `.env` نگهداری می‌شوند.
- فایل‌های محیطی و اطلاعات محرمانه نباید وارد Git شوند.
- فایل `.env.example` برای معرفی متغیرهای موردنیاز پروژه استفاده می‌شود.

## 🌿 ساختار شاخه‌های Git

پروژه از ساختار شاخه‌بندی زیر استفاده می‌کند:

- `main` : نسخه پایدار پروژه
- `develop` : شاخه اصلی توسعه
- `feature/*` : توسعه قابلیت‌های جدید
- `fix/*` : رفع ایرادات

## 🚀 وضعیت توسعه

پروژه در مرحله توسعه و تکمیل قابلیت‌های اصلی Backend قرار دارد.

قابلیت‌های جدید پس از توسعه، تست و بررسی به شاخه اصلی توسعه اضافه خواهند شد.

## 📌 مالکیت پروژه

**Boomyar – بوم‌یار**

سامانه مدیریت هوشمند ساختمان
