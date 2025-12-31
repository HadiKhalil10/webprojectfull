import express from "express";
import cors from "cors";
import {db} from "../db.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("HadiBookstore backend is running");
});
// an api that get books data
app.get("/api/books", (req, res) => {
  const sql = "SELECT * FROM books";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});
// Login endpoint
app.post("api/users", (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: "Name and password are required" });
  }

  db.query("SELECT * FROM users WHERE name = ?", [name], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = results[0];

    // Check password
    if (user.password === password) {
      return res.json({ message: "Login successful", userId: user.id });
    } else {
      return res.status(401).json({ message: "Incorrect password" });
    }
  });
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
