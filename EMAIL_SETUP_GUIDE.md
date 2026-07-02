# 📧 Email Setup Guide - การตั้งค่าการส่งอีเมล

## 🚀 วิธีการตั้งค่า EmailJS (แนะนำ)

### 1. สมัครสมาชิก EmailJS
1. ไปที่ [https://www.emailjs.com/](https://www.emailjs.com/)
2. สมัครสมาชิกฟรี (Free Plan: ส่งได้ 200 อีเมล/เดือน)
3. ยืนยันอีเมล

### 2. ตั้งค่า Email Service
1. เข้า Dashboard → **Email Services**
2. คลิก **Add New Service**
3. เลือก **Gmail** (หรือบริการอื่นที่คุณใช้)
4. ใส่ข้อมูล Gmail ของคุณ:
   - **Email**: wuttichai14472@gmail.com
   - **Password**: ใช้ App Password (ไม่ใช่รหัสผ่านปกติ)
5. คลิก **Create Service**
6. **คัดลอก Service ID** (เช่น `service_xxxxxxx`)

### 3. สร้าง Email Template
1. ไปที่ **Email Templates**
2. คลิก **Create New Template**
3. ตั้งค่า Template:

```
Subject: {{subject}}

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
This message was sent from your portfolio website.
```

4. คลิก **Save**
5. **คัดลอก Template ID** (เช่น `template_xxxxxxx`)

### 4. รับ Public Key
1. ไปที่ **Account** → **General**
2. **คัดลอก Public Key** (เช่น `xxxxxxxxxxxxxxxxx`)

### 5. อัปเดต Configuration
เปิดไฟล์ `lib/email-config.ts` และเปลี่ยน:

```typescript
export const EMAIL_CONFIG = {
  SERVICE_ID: 'service_xxxxxxx', // ใส่ Service ID ที่ได้
  TEMPLATE_ID: 'template_xxxxxxx', // ใส่ Template ID ที่ได้
  PUBLIC_KEY: 'xxxxxxxxxxxxxxxxx', // ใส่ Public Key ที่ได้
  // ... ส่วนอื่นๆ
}
```

## 🔐 การตั้งค่า Gmail App Password

### สำหรับ Gmail:
1. เปิด **Google Account Settings**
2. ไปที่ **Security** → **2-Step Verification** (ต้องเปิดก่อน)
3. ไปที่ **App passwords**
4. เลือก **Mail** และ **Other (Custom name)**
5. ใส่ชื่อ: "Portfolio Website"
6. **คัดลอก App Password** (16 หลัก)
7. ใช้ App Password นี้ใน EmailJS แทนรหัสผ่านปกติ

## 🛠️ ทางเลือกอื่น

### 1. ใช้ Netlify Forms (หาก deploy บน Netlify)
```html
<form name="contact" method="POST" data-netlify="true">
  <!-- form fields -->
</form>
```

### 2. ใช้ Formspree
1. ไปที่ [https://formspree.io/](https://formspree.io/)
2. สมัครสมาชิกฟรี
3. สร้างฟอร์มใหม่
4. ใช้ endpoint ที่ได้

### 3. ใช้ API Route (Next.js)
สร้าง API endpoint ใน `app/api/send-email/route.ts`

## ✅ การทดสอบ

1. เปิดเว็บไซต์
2. ไปที่หน้า Contact
3. กรอกข้อมูลทดสอบ
4. คลิก "Send Message"
5. ตรวจสอบอีเมลใน wuttichai14472@gmail.com

## 🚨 Troubleshooting

### ปัญหาที่พบบ่อย:
1. **"EmailJS not configured yet"**: ยังไม่ได้ตั้งค่า EMAIL_CONFIG
2. **"Invalid credentials"**: Service ID, Template ID, หรือ Public Key ผิด
3. **"Template not found"**: Template ID ไม่ถูกต้อง
4. **"Service not found"**: Service ID ไม่ถูกต้อง

### การแก้ไข:
1. ตรวจสอบ EMAIL_CONFIG ใน `lib/email-config.ts`
2. ตรวจสอบการตั้งค่าใน EmailJS Dashboard
3. ตรวจสอบ App Password ของ Gmail
4. ดู Console Log สำหรับ error details

## 📞 การติดต่อ

หากมีปัญหาการตั้งค่า สามารถติดต่อได้ที่:
- **Email**: wuttichai14472@gmail.com
- **GitHub**: [github.com/wuttichai1447](https://github.com/wuttichai1447)
