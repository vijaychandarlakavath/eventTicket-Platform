const express = require("express");
const router = express.Router();
const db = require("../db");

// Book a ticket
router.post("/", (req, res) => {
  const { user_id, event_id } = req.body;

  // Check seats available
  db.query("SELECT * FROM events WHERE id = ?", [event_id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: "Event not found" });

    const event = results[0];
    if (event.seats <= 0) return res.status(400).json({ error: "No seats available!" });

    const seat_number = `Seat ${event.total_seats - event.seats + 1}`;

    // Insert booking
    db.query(
      "INSERT INTO bookings (user_id, event_id, seat_number, status) VALUES (?, ?, ?, 'pending')",
      [user_id, event_id, seat_number],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });

        // Decrease seats
        db.query("UPDATE events SET seats = seats - 1 WHERE id = ?", [event_id], (err) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ message: "Ticket booked! Waiting for admin approval." });
        });
      }
    );
  });
});

// Get all bookings (admin)
router.get("/all", (req, res) => {
  db.query(
    `SELECT b.id, u.name as user_name, e.name as event_name, 
     e.date, b.seat_number, b.status, b.booked_at 
     FROM bookings b 
     JOIN users u ON b.user_id = u.id 
     JOIN events e ON b.event_id = e.id
     ORDER BY b.booked_at DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// Get bookings for a user
router.get("/user/:user_id", (req, res) => {
  db.query(
    `SELECT b.id, e.name as event_name, e.date, 
     b.seat_number, b.status, b.booked_at 
     FROM bookings b 
     JOIN events e ON b.event_id = e.id 
     WHERE b.user_id = ?
     ORDER BY b.booked_at DESC`,
    [req.params.user_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// Approve or reject booking (admin)
router.put("/:id", (req, res) => {
  const { status } = req.body;
  db.query(
    "UPDATE bookings SET status = ? WHERE id = ?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: `Booking ${status} successfully!` });
    }
  );
});

module.exports = router;