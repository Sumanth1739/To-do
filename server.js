const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 1️⃣ Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "yourpassword",
  database: "todo_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Connected to MySQL");
});

// 2️⃣ Routes
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/todos", (req, res) => {
  const { text } = req.body;
  db.query("INSERT INTO todos (text, done) VALUES (?, ?)", [text, false], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, text, done: false });
  });
});

app.put("/todos/:id", (req, res) => {
  const { done } = req.body;
  db.query("UPDATE todos SET done = ? WHERE id = ?", [done, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.delete("/todos/:id", (req, res) => {
  db.query("DELETE FROM todos WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
