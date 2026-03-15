const express = require("express");
const router = express.Router();
const db = require("../db");

// Register
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) return res.status(400).json({ error: "Email already exists" });
    db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')",
      [name, email, password],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Registered successfully!", userId: result.insertId });
      }
    );
  });
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length === 0)
        return res.status(401).json({ error: "Invalid email or password" });
      const user = results[0];
      res.json({
        message: "Login successful!",
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    }
  );
});

// Get all users with booking count (admin)
router.get("/users", (req, res) => {
  db.query(
    `SELECT u.id, u.name, u.email, u.role, u.created_at,
     COUNT(b.id) as booking_count
     FROM users u
     LEFT JOIN bookings b ON u.id = b.user_id
     WHERE u.role = 'user'
     GROUP BY u.id
     ORDER BY u.created_at DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

module.exports = router;