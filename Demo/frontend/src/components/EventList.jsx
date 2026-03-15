import "../App.css";

function EventList({ events, onBook }) {
  return (
    <div className="events-grid">
      {events.map((event, index) => {
        const fillPercent = ((event.seats) / 100) * 100;
        return (
          <div key={event.id} className="event-card">
            <div className="event-badge">
              {index === 0 ? "Festival" : index === 1 ? "Concert" : "Conference"}
            </div>
            <h2>{event.name}</h2>
            <div className="event-meta">
              <div className="meta-row">
                <span>📅</span>
                <span>{event.date}</span>
              </div>
              <div className="meta-row">
                <span>💺</span>
                <span>{event.seats} seats remaining</span>
              </div>
            </div>
            <div className="seats-bar">
              <div className="seats-fill" style={{ width: `${fillPercent}%` }} />
            </div>
            <button className="btn-book" onClick={() => onBook(event)}>
              Book Ticket →
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default EventList;