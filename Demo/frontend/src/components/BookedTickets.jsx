import { useState, useEffect } from "react";

function BookedTickets({ userId }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/bookings/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setBookings(data));
  }, [userId]);

  if (bookings.length === 0) {
    return (
      <div className="empty-state">
        <div className="emoji">🎟️</div>
        <h3>No tickets booked yet</h3>
        <p>Head over to Events and book your first ticket!</p>
      </div>
    );
  }

  return (
    <div>
      {bookings.map((booking, index) => (
        <div className="ticket-card" key={booking.id}>
          <div className="ticket-number">#{index + 1}</div>
          <div className="ticket-info">
            <h3>{booking.event_name}</h3>
            <p>📅 {booking.date} &nbsp;|&nbsp; 💺 {booking.seat_number} &nbsp;|&nbsp; 🕐 {new Date(booking.booked_at).toLocaleDateString()}</p>
          </div>
          <div style={{
            marginLeft: "auto", padding: "0.3rem 0.9rem", borderRadius: "20px",
            fontSize: "0.78rem", fontWeight: "600",
            background: booking.status === "approved"
              ? "rgba(6,182,212,0.15)"
              : booking.status === "rejected"
              ? "rgba(255,107,53,0.15)"
              : "rgba(124,58,237,0.15)",
            color: booking.status === "approved"
              ? "#06b6d4"
              : booking.status === "rejected"
              ? "#ff6b35"
              : "#7c3aed",
            border: `1px solid ${booking.status === "approved"
              ? "rgba(6,182,212,0.3)"
              : booking.status === "rejected"
              ? "rgba(255,107,53,0.3)"
              : "rgba(124,58,237,0.3)"}`
          }}>
            {booking.status === "approved" ? "✅ Approved" : booking.status === "rejected" ? "❌ Rejected" : "⏳ Pending"}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BookedTickets;