// mini-server.js
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const UPLOAD_FOLDER = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_FOLDER)) fs.mkdirSync(UPLOAD_FOLDER);

const upload = multer({ dest: UPLOAD_FOLDER });

// POST upload (what your frontend calls)
app.post("/upload-epic-file", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file received" });
  return res.json({ filename: req.file.filename, original: req.file.originalname });
});

// GET list for frontend
app.get("/api/epic-files", (req, res) => {
  const files = fs.readdirSync(UPLOAD_FOLDER).map(f => ({ filename: f }));
  res.json(files);
});

// serve uploaded files
app.use("/uploads", express.static(UPLOAD_FOLDER));

app.listen(8000, () => console.log("Mini server running http://127.0.0.1:8000"));
