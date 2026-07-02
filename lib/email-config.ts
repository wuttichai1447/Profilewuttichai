// EmailJS Configuration
// ต้องไปสมัครและตั้งค่าที่ https://www.emailjs.com/

export const EMAIL_CONFIG = {
  // ใส่ข้อมูลจาก EmailJS Dashboard
  SERVICE_ID: 'service_eicp89k',
  TEMPLATE_ID: 'template_v7c28td',
  PUBLIC_KEY: 'ckqLzccyWWb8h3FEc',
  
  // อีเมลปลายทาง
  TO_EMAIL: 'wuttichai14472@gmail.com',
  
  // ข้อความสำเร็จ
  SUCCESS_MESSAGE: 'Message sent successfully! I\'ll get back to you soon.',
  
  // ข้อความผิดพลาด
  ERROR_MESSAGE: 'Failed to send message. Please try again or contact me directly.'
}

// Template Variables สำหรับ EmailJS
export interface EmailTemplateData extends Record<string, unknown> {
  from_name: string
  from_email: string
  subject: string
  message: string
  to_email: string
}

// ตัวอย่าง Template ที่ใช้ใน EmailJS
/*
Subject: {{subject}}

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
This message was sent from your portfolio website.
*/
