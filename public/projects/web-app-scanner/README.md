# Web App Scanner - Project Images

## วิธีการเพิ่มรูปภาพ

1. **วางรูปภาพในโฟลเดอร์นี้** โดยใช้ชื่อไฟล์ตามที่กำหนดไว้ใน `lib/projects-data.ts`:
   - `dashboard.png` - หน้าจอหลักของระบบ
   - `inventory.png` - หน้าจัดการสินค้าคงคลัง
   - `scanner.png` - หน้าจอสแกนเนอร์
   - `reports.png` - หน้าสร้างรายงาน

2. **รูปแบบไฟล์ที่แนะนำ**:
   - รูปแบบ: PNG หรือ JPG
   - ขนาด: 1200x800 pixels หรืออัตราส่วน 3:2
   - คุณภาพ: ความละเอียดสูงสำหรับการแสดงผลที่ดี

3. **การตั้งชื่อไฟล์**:
   - ใช้ตัวอักษรพิมพ์เล็ก
   - ใช้เครื่องหมายขีด (-) แทนช่องว่าง
   - ตัวอย่าง: `user-dashboard.png`, `admin-panel.png`

4. **การอัปเดตข้อมูลโปรเจค**:
   - แก้ไขไฟล์ `lib/projects-data.ts`
   - เพิ่มชื่อไฟล์ใหม่ใน `additionalImages` array
   - ตรวจสอบให้แน่ใจว่า path ถูกต้อง

## ตัวอย่างการเพิ่มรูปภาพใหม่

```typescript
// ใน lib/projects-data.ts
additionalImages: [
  "/projects/web-app-scanner/dashboard.png",
  "/projects/web-app-scanner/inventory.png",
  "/projects/web-app-scanner/scanner.png",
  "/projects/web-app-scanner/reports.png",
  "/projects/web-app-scanner/new-feature.png" // รูปภาพใหม่
],
```

## หมายเหตุ

- รูปภาพจะแสดงในหน้าแสดงรายละเอียดโปรเจค
- สามารถคลิกที่รูปภาพเพื่อดูในขนาดเต็ม
- รูปภาพจะแสดงในรูปแบบ grid 4 คอลัมน์บนหน้าจอขนาดใหญ่


















