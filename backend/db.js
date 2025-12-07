// backend/db.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbFile = process.env.DB_FILE || path.join(__dirname, 'data', 'database.sqlite');

// ensure folder exists
const dir = path.dirname(dbFile);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new sqlite3.Database(dbFile, (err) => {
  if (err) console.error('Could not open database', err);
  else console.log('Connected to SQLite DB at', dbFile);
});

module.exports = db;
