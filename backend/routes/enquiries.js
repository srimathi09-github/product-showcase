// backend/routes/enquiries.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /api/enquiries
router.post('/', (req, res) => {
  const { product_id, name, email, phone, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'name, email and message are required' });

  const stmt = db.prepare('INSERT INTO enquiries (product_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)');
  stmt.run([product_id || null, name, email, phone || null, message], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID });
  });
});

// GET /api/enquiries  (simple admin token check optional)
router.get('/', (req, res) => {
  const token = req.headers['x-admin-token'];
  const ADMIN_TOKEN = process.env.ADMIN_TOKEN || null;
  if (ADMIN_TOKEN && token !== ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });

  db.all(`SELECT e.*, p.name as product_name FROM enquiries e LEFT JOIN products p ON e.product_id = p.id ORDER BY e.created_at DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ enquiries: rows });
  });
});

module.exports = router;
