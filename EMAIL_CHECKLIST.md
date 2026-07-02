# ✅ EmailJS Setup Checklist

## 🔍 ตรวจสอบการตั้งค่า EmailJS

### 1. **Email Service Configuration**
- [ ] เข้า EmailJS Dashboard → Email Services
- [ ] ตรวจสอบ Service ID: `service_eicp89k`
- [ ] ตรวจสอบว่าใช้ Gmail App Password (ไม่ใช่รหัสผ่านปกติ)
- [ ] ทดสอบการเชื่อมต่อ

### 2. **Email Template Configuration**
- [ ] เข้า EmailJS Dashboard → Email Templates
- [ ] ตรวจสอบ Template ID: `template_v7c28td`
- [ ] ตรวจสอบ Template Variables:
  ```
  {{from_name}} - ชื่อผู้ส่ง
  {{from_email}} - อีเมลผู้ส่ง
  {{subject}} - หัวข้อ
  {{message}} - ข้อความ
  {{to_email}} - อีเมลปลายทาง
  ```

### 3. **Account Settings**
- [ ] เข้า Account → General
- [ ] ตรวจสอบ Public Key: `ckqLzccyWWb8h3FEc`
- [ ] ตรวจสอบ Quota: 200 emails/month (Free Plan)

### 4. **Domain Whitelist**
- [ ] เข้า Account → Security
- [ ] เพิ่ม Domain ที่อนุญาต:
  - `localhost:3000` (สำหรับ development)
  - `your-domain.com` (สำหรับ production)

### 5. **Gmail App Password**
- [ ] เปิด 2-Step Verification ใน Gmail
- [ ] สร้าง App Password สำหรับ "Portfolio Website"
- [ ] ใช้ App Password นี้ใน EmailJS (ไม่ใช่รหัสผ่าน Gmail)

## 🧪 การทดสอบ

### 1. **ทดสอบใน Development**
```bash
npm run dev
# เปิด http://localhost:3000
# ไปที่หน้า Contact
# กรอกข้อมูลทดสอบ
# คลิก Send Message
```

### 2. **ตรวจสอบผลลัพธ์**
- [ ] แสดงข้อความ "Message sent successfully!"
- [ ] ตรวจสอบอีเมลใน wuttichai14472@gmail.com
- [ ] อีเมลมีข้อมูลครบถ้วน

### 3. **ตรวจสอบ Console Log**
- [ ] เปิด Developer Tools (F12)
- [ ] ดู Console สำหรับ error messages
- [ ] ตรวจสอบ Network tab สำหรับ API calls

## 🚨 ปัญหาที่พบบ่อย

### ❌ "Invalid credentials"
- ตรวจสอบ Gmail App Password
- ตรวจสอบ Service ID

### ❌ "Template not found"
- ตรวจสอบ Template ID
- ตรวจสอบ Template Variables

### ❌ "Service not found"
- ตรวจสอบ Service ID
- ตรวจสอบการเชื่อมต่อ Gmail

### ❌ "Quota exceeded"
- ตรวจสอบจำนวนอีเมลที่ส่งแล้ว
- รอเดือนถัดไป หรือ upgrade plan

## 📞 การติดต่อ

หากมีปัญหา:
- **Email**: wuttichai14472@gmail.com
- **GitHub**: github.com/wuttichai1447




