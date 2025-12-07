// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const productsRouter = require('./routes/products');
const enquiriesRouter = require('./routes/enquiries');
const db = require('./db');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3001;

const app = express();
app.use(cors());
app.use(bodyParser.json());

// static files for demo images (frontend references /images/...)
const publicDir = path.join(__dirname, '..', 'frontend', 'public');
if (fs.existsSync(publicDir)) app.use('/images', express.static(path.join(publicDir, 'images')));

app.use('/api/products', productsRouter);
app.use('/api/enquiries', enquiriesRouter);

// basic health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
