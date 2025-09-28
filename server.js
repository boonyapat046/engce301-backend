// server.js - ENGCE301 Express Server (with env + middleware + validation)
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const Joi = require('joi');
require('dotenv').config(); // โหลดตัวแปรจาก .env

const app = express();

// ===== Middleware (ลำดับมีผล) =====
app.use(helmet());           // เพิ่ม security headers
app.use(cors());             // อนุญาต cross-origin (เช่น React ที่อีกพอร์ต)
app.use(express.json());     // อ่าน JSON body
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ===== Env / Config =====
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'ENGCE301 App';

// ===== Routes =====

// GET: หน้าแรกทดสอบ
app.get('/', (req, res) => {
  res.send(`<h1>Hello from ${APP_NAME}!</h1>`);
});

// GET: ทดสอบส่ง JSON (ใช้ลอง CORS/Fetch)
app.get('/api/data', (req, res) => {
  res.json({ message: 'This data is open for everyone!' });
});

// Joi schema สำหรับตรวจข้อมูลผู้ใช้
const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required(),
  birth_year: Joi.number().integer().min(1900).max(new Date().getFullYear())
});

// POST: สร้างผู้ใช้ (demo validation)
app.post('/api/users', (req, res) => {
  const { error, value } = userSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: 'Invalid data', details: error.details });
  }
  // ตรงนี้ปกติจะ "บันทึกลงฐานข้อมูล"
  // เดโม: ตอบกลับข้อมูลที่ผ่านการตรวจแล้ว
  res.status(201).json({ message: 'User created successfully!', data: value });
});
// GET: ตรวจสุขภาพระบบ (health check)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: APP_NAME,
    time: new Date().toISOString()
  });
});
const userRouter = require('./routes/user.routes');
app.use('/api', userRouter);


// 404 handler (เมื่อไม่พบเส้นทาง)
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

// Error handler (ตัวสุดท้าย)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

// ===== Start server =====
app.listen(PORT, () => {
  console.log(`🚀 ${APP_NAME} is running on http://localhost:${PORT}`);
});
