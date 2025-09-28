// routes/user.routes.js
const express = require('express');
const Joi = require('joi');
const router = express.Router();

// schema ตรวจข้อมูล
const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().pattern(/^[a-zA-Z0-9]{3,30}$/).required(),
  birth_year: Joi.number().integer().min(1900).max(new Date().getFullYear())
});

// ที่เก็บข้อมูลจำลอง (แทน DB)
const users = [];

// POST /api/users  — สร้างผู้ใช้ (ตรวจข้อมูล)
router.post('/users', (req, res) => {
  const { error, value } = userSchema.validate(req.body);
  if (error) return res.status(400).json({ message: 'Invalid data', details: error.details });
  users.push(value);
  res.status(201).json({ message: 'User created successfully!', data: value });
});

// GET /api/users — ดูรายการผู้ใช้ (จำลอง)
router.get('/users', (req, res) => {
  res.json({ count: users.length, data: users });
});

module.exports = router;
