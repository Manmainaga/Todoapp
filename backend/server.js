const express = require("express");
const app = express();
const cors = require("cors");
const mysql2 = require("mysql2");

app.use(cors());
app.use(express.json());

// Database connection
const db = mysql2.createConnection({
  host: "localhost",
  user: "root",
  password: "Manmai@1919", // <-- change if different
  database: "todo",
});

db.connect((err) => {
  if (err) {
    console.log("❌ Error connecting to the database", err);
    return;
  }
  console.log("✅ Connected to database");
});

// Default route
app.get("/", (req, res) => {
  res.send("Todo API is running...");
});

// Get all todos
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todoitems", (err, results) => {
    if (err) {
      console.log("Error fetching todos", err);
      res.status(500).send("Error fetching todos");
      return;
    }
    res.json(results);
  });
});

// Add a todo
app.post("/add-item", (req, res) => {
  const { text } = req.body;
  db.query(
    "INSERT INTO todoitems (ItemDescription) VALUES (?)",
    [text],
    (err, results) => {
      if (err) {
        console.log("Error inserting todo", err);
        res.status(500).send("Error inserting todo");
        return;
      }
      res.json({ id: results.insertId, text });
    }
  );
});

// Delete a todo
app.delete("/delete-item/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM todoitems WHERE id = ?", [id], (err, results) => {
    if (err) {
      console.log("Error deleting todo", err);
      res.status(500).send("Error deleting todo");
      return;
    }
    res.json({ success: true });
  });
});

// Update a todo
app.put("/update-item/:id", (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  db.query(
    "UPDATE todoitems SET ItemDescription = ? WHERE id = ?",
    [text, id],
    (err, results) => {
      if (err) {
        console.log("Error updating todo", err);
        res.status(500).send("Error updating todo");
        return;
      }
      res.json({ success: true });
    }
  );
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
