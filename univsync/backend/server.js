require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Postgres pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

// Projects
app.get("/api/projects", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, title, description, sync_score, repo_url, live_url, created_at FROM projects ORDER BY created_at DESC LIMIT 50");
    res.json({ data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/projects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM projects WHERE id = $1 LIMIT 1", [id]);
    res.json({ data: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/projects", async (req, res) => {
  try {
    const { title, description, author_id, tags } = req.body;
    const result = await pool.query(
      `INSERT INTO projects (title, description, author_id, tags) VALUES ($1,$2,$3,$4) RETURNING *`,
      [title, description, author_id || null, tags || []]
    );
    res.json({ data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Leaderboard
app.get("/api/leaderboard", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, full_name, avatar_url, sync_points FROM profiles ORDER BY sync_points DESC LIMIT 10");
    res.json({ data: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tests & attempts (simplified)
app.get("/api/tests", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, title, duration, difficulty FROM tests ORDER BY created_at DESC");
    res.json({ data: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/tests/:id/attempt", async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, score } = req.body;
    const result = await pool.query("INSERT INTO test_attempts (test_id, user_id, score) VALUES ($1,$2,$3) RETURNING *", [id, user_id, score]);
    res.json({ data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});