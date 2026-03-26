const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'db',
  database: process.env.DB_NAME || 'healthai_dev',
  password: process.env.DB_PASSWORD || 'postgres',
  port: process.env.DB_PORT || 5432,
});

app.get('/', (req, res) => res.send('API is running...'));

// --- API ENDPOINTLERI ---

app.get('/api/people', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM people ORDER BY id ASC');
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

app.get('/api/people/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM people WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "NOT_FOUND" });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

app.post('/api/people', async (req, res) => {
  const { full_name, email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!full_name || !email || !emailRegex.test(email)) {
    return res.status(400).json({ error: "VALIDATION_ERROR" });
  }

  try {
    const result = await pool.query(
      'INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING *',
      [full_name, email]
    );
    res.status(201).json(result.rows[0]); // Success: 201 Created
  } catch (err) {
    if (err.code === '23505') { 
      return res.status(409).json({ error: "EMAIL_ALREADY_EXISTS" });
    }
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

app.put('/api/people/:id', async (req, res) => {
  const { full_name, email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!full_name || !email || !emailRegex.test(email)) {
    return res.status(400).json({ error: "VALIDATION_ERROR" });
  }

  try {
    const result = await pool.query(
      'UPDATE people SET full_name = $1, email = $2 WHERE id = $3 RETURNING *',
      [full_name, email, req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "NOT_FOUND" });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: "EMAIL_ALREADY_EXISTS" });
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

app.delete('/api/people/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM people WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "NOT_FOUND" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "SERVER_ERROR" });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend is running on port ${PORT}`);
});