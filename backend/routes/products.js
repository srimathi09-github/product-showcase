// backend/routes/products.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/products?search=&category=&page=&limit=
router.get('/', (req, res) => {
  const search = req.query.search ? `%${req.query.search}%` : '%';
  const category = req.query.category && req.query.category !== 'all' ? req.query.category : null;
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '6', 10);
  const offset = (page - 1) * limit;

  let countQuery = 'SELECT COUNT(*) as count FROM products WHERE name LIKE ?';
  let dataQuery = 'SELECT * FROM products WHERE name LIKE ?';
  const params = [search];

  if (category) {
    countQuery += ' AND category = ?';
    dataQuery += ' AND category = ?';
    params.push(category);
  }

  dataQuery += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  const dataParams = params.concat([limit, offset]);

  db.get(countQuery, params, (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    const total = row.count || 0;
    db.all(dataQuery, dataParams, (err2, rows) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ products: rows, total, page, limit });
    });
  });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Product not found' });
    res.json({ product: row });
  });
});

module.exports = router;
