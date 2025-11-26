const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { Pool } = require("pg");

const app = express();
const PORT = 8000;

// -------------------------
// PostgreSQL Connection
// -------------------------
const pool = new Pool({
  user: "postgres",
  host: "RAATS2TST",
  database: "PerformanceTest",
  password: "pgdev",
  port: 5432,
});

// Test connection
pool.query("SELECT NOW()", (err, res) => {
  if (err) console.error("DB connection error:", err);
  else console.log("Connected! Time:", res.rows[0].now);
});

// -------------------------
// Enable CORS & JSON parsing
// -------------------------
// Allow requests from any origin
app.use(cors({ origin: "*", methods: ["GET", "POST", "OPTIONS"], allowedHeaders: ["Content-Type"] }));
app.use(express.json());

// -------------------------
// Ensure dev schema and epic_files table exist
// -------------------------
async function ensureDB() {
  try {
    await pool.query(`CREATE SCHEMA IF NOT EXISTS dev`);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS dev.epic_files (
        id SERIAL PRIMARY KEY,
        filename VARCHAR NOT NULL
      )
    `);
    console.log("Database ready ✅");
  } catch (err) {
    console.error("Error setting up database:", err.message);
  }
}
ensureDB();

// -------------------------
// Uploads folder setup
// -------------------------
const UPLOAD_FOLDER = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_FOLDER)) fs.mkdirSync(UPLOAD_FOLDER);

// Serve uploaded files statically
app.use("/uploads", express.static(UPLOAD_FOLDER));

// -------------------------
// Multer storage config
// -------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_FOLDER),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    cb(null, `${name}${ext}`); // no timestamp
  },
});
const upload = multer({ storage });

// -------------------------
// Upload Epic File Endpoint
// -------------------------
app.post("/upload-epic-file", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { filename } = req.file;

    const query = `
      INSERT INTO dev.epic_files (filename)
      VALUES ($1)
      RETURNING id, filename
    `;
    const result = await pool.query(query, [filename]);

    return res.status(200).json(result.rows[0] || { filename });
  } catch (err) {
    console.error("Upload failed:", err);
    res.status(500).json({ error: err.message });
  }
});

// -------------------------
// Get uploaded files
// -------------------------
app.get("/api/epics-files", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, filename FROM dev.epic_files ORDER BY id DESC"
    );
    res.json(result.rows || []);
  } catch (err) {
    console.error("Fetching files failed:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// -------------------------
// Example GET endpoints
// -------------------------
app.get("/api/dashboard", (req, res) => res.json({}));
app.get("/api/epics", (req, res) => res.json([]));
app.get("/api/scenarios", (req, res) => res.json([]));
app.get("/api/execution", (req, res) => res.json([]));
app.get("/api/results", (req, res) => res.json([]));
app.get("/api/insights", (req, res) => res.json({}));
app.get("/api/reports", (req, res) => res.json([]));

// -------------------------
// Start server
// -------------------------
app.listen(PORT, () => {
  console.log(`Backend server running at http://127.0.0.1:${PORT}`);
});
