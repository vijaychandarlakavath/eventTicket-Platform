import { useState, useEffect } from "react";
import EventList from "./components/EventList";
import BookedTickets from "./components/BookedTickets";
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("events");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const fetchEvents = () => {
    fetch("http://localhost:5000/api/events")
      .then((res) => res.json())
      .then((data) => { setEvents(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleBooking = (event) => {
    fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id, event_id: event.id })
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || data.error);
        fetchEvents(); // refresh seats count
      });
  };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setActiveTab("events");
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab("events");
  };

  if (!user) return <Login onLogin={handleLogin} />;

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand">🎫 TicketVerse</div>
        <div className="navbar-tabs">
          {user.role === "admin" ? (
            <button
              className={`tab-btn ${activeTab === "admin" ? "active" : ""}`}
              onClick={() => setActiveTab("admin")}
            >
              ⚙️ Admin Panel
            </button>
          ) : (
            <>
              <button
                className={`tab-btn ${activeTab === "events" ? "active" : ""}`}
                onClick={() => setActiveTab("events")}
              >
                🎭 Events
              </button>
              <button
                className={`tab-btn ${activeTab === "tickets" ? "active" : ""}`}
                onClick={() => setActiveTab("tickets")}
              >
                🎟️ My Tickets
              </button>
            </>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            👤 {user.name}
          </span>
          <button className="tab-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {user.role === "admin" ? (
        <AdminPanel />
      ) : activeTab === "events" ? (
        <>
          <div className="hero">
            <h1>Discover & Book <span>Amazing Events</span></h1>
            <p>From college fests to tech conferences — your next experience is one click away.</p>
          </div>
          <div className="events-section">
            <div className="section-title">Upcoming Events</div>
            {loading ? (
              <p style={{ color: "var(--muted)", textAlign: "center" }}>Loading events...</p>
            ) : (
              <EventList events={events} onBook={handleBooking} />
            )}
          </div>
        </>
      ) : (
        <div className="tickets-section">
          <div className="section-title">My Booked Tickets</div>
          <BookedTickets userId={user.id} />
        </div>
      )}
    </div>
  );
}

export default App;