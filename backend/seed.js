// backend/seed.js
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('./db');

const schema = fs.readFileSync(path.join(__dirname, '..', 'schema.sql'), 'utf8');
const seed = fs.readFileSync(path.join(__dirname, '..', 'seed.sql'), 'utf8');

db.exec(schema, (err) => {
  if (err) return console.error('Failed to create schema', err);
  console.log('Schema created');
  db.exec(seed, (err2) => {
    if (err2) return console.error('Failed to run seed', err2);
    console.log('Seed data inserted');
    process.exit(0);
  });
});
