import { useState, useEffect } from "react";

function AdminPanel() {
  const [activeSection, setActiveSection] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchBookings = () => {
    fetch("http://localhost:5000/api/bookings/all")
      .then((res) => res.json())
      .then((data) => setBookings(data));
  };

  const fetchUsers = () => {
    fetch("http://localhost:5000/api/auth/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  };

  useEffect(() => {
    fetchBookings();
    fetchUsers();
  }, []);

  const handleAction = (id, status) => {
    fetch(`http://localhost:5000/api/bookings/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    })
      .then((res) => res.json())
      .then((data) => { alert(data.message); fetchBookings(); });
  };

  return (
    <div className="tickets-section">

      {/* Admin Section Tabs */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
        <button
          onClick={() => setActiveSection("bookings")}
          style={{
            padding: "0.6rem 1.5rem", borderRadius: "10px", border: "none",
            cursor: "pointer", fontWeight: "600", fontSize: "0.95rem",
            background: activeSection === "bookings"
              ? "linear-gradient(135deg, #ff6b35, #7c3aed)"
              : "var(--card)",
            color: activeSection === "bookings" ? "white" : "var(--muted)",
            border: "1px solid var(--border)"
          }}
        >
          🎟️ All Bookings ({bookings.length})
        </button>
        <button
          onClick={() => setActiveSection("users")}
          style={{
            padding: "0.6rem 1.5rem", borderRadius: "10px", border: "none",
            cursor: "pointer", fontWeight: "600", fontSize: "0.95rem",
            background: activeSection === "users"
              ? "linear-gradient(135deg, #ff6b35, #7c3aed)"
              : "var(--card)",
            color: activeSection === "users" ? "white" : "var(--muted)",
            border: "1px solid var(--border)"
          }}
        >
          👥 Registered Users ({users.length})
        </button>
      </div>

      {/* BOOKINGS SECTION */}
      {activeSection === "bookings" && (
        <div>
          <div className="section-title">🎟️ All Bookings</div>
          {bookings.length === 0 ? (
            <div className="empty-state">
              <div className="emoji">📋</div>
              <h3>No bookings yet</h3>
              <p>Bookings will appear here when users book tickets</p>
            </div>
          ) : (
            bookings.map((b, index) => (
              <div className="ticket-card" key={b.id}>
                <div className="ticket-number">#{index + 1}</div>
                <div className="ticket-info">
                  <h3>{b.event_name}</h3>
                  <p>👤 {b.user_name} &nbsp;|&nbsp; 📅 {b.date} &nbsp;|&nbsp; 💺 {b.seat_number} &nbsp;|&nbsp; 🕐 {new Date(b.booked_at).toLocaleDateString()}</p>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{
                    padding: "0.3rem 0.9rem", borderRadius: "20px", fontSize: "0.78rem",
                    fontWeight: "600",
                    background: b.status === "approved"
                      ? "rgba(6,182,212,0.15)"
                      : b.status === "rejected"
                      ? "rgba(255,107,53,0.15)"
                      : "rgba(124,58,237,0.15)",
                    color: b.status === "approved" ? "#06b6d4"
                      : b.status === "rejected" ? "#ff6b35" : "#7c3aed",
                    border: `1px solid ${b.status === "approved"
                      ? "rgba(6,182,212,0.3)"
                      : b.status === "rejected"
                      ? "rgba(255,107,53,0.3)"
                      : "rgba(124,58,237,0.3)"}`
                  }}>
                    {b.status === "approved" ? "✅ Approved"
                      : b.status === "rejected" ? "❌ Rejected" : "⏳ Pending"}
                  </span>
                  {b.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleAction(b.id, "approved")}
                        style={{
                          padding: "0.4rem 1rem", borderRadius: "8px", border: "none",
                          background: "linear-gradient(135deg, #06b6d4, #7c3aed)",
                          color: "white", cursor: "pointer", fontSize: "0.85rem", fontWeight: "600"
                        }}
                      >
                        ✅ Approve
                      </button>
                      <button
                        onClick={() => handleAction(b.id, "rejected")}
                        style={{
                          padding: "0.4rem 1rem", borderRadius: "8px",
                          background: "rgba(255,107,53,0.2)", color: "#ff6b35",
                          cursor: "pointer", fontSize: "0.85rem", fontWeight: "600",
                          border: "1px solid rgba(255,107,53,0.3)"
                        }}
                      >
                        ❌ Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* USERS SECTION */}
      {activeSection === "users" && (
        <div>
          <div className="section-title">👥 Registered Users</div>
          {users.length === 0 ? (
            <div className="empty-state">
              <div className="emoji">👥</div>
              <h3>No users registered yet</h3>
              <p>Users will appear here when they register</p>
            </div>
          ) : (
            users.map((user, index) => (
              <div className="ticket-card" key={user.id}>
                <div className="ticket-number">#{index + 1}</div>
                <div className="ticket-info">
                  <h3>{user.name}</h3>
                  <p>📧 {user.email} &nbsp;|&nbsp; 🗓️ Joined: {new Date(user.created_at).toLocaleDateString()}</p>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.4rem" }}>
                  <span style={{
                    padding: "0.3rem 0.9rem", borderRadius: "20px", fontSize: "0.78rem",
                    fontWeight: "600",
                    background: user.role === "admin"
                      ? "rgba(255,107,53,0.15)" : "rgba(6,182,212,0.15)",
                    color: user.role === "admin" ? "#ff6b35" : "#06b6d4",
                    border: `1px solid ${user.role === "admin"
                      ? "rgba(255,107,53,0.3)" : "rgba(6,182,212,0.3)"}`
                  }}>
                    {user.role === "admin" ? "⚙️ Admin" : "👤 User"}
                  </span>
                  <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                    🎟️ {user.booking_count} ticket(s) booked
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default AdminPanel;