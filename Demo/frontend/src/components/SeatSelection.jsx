import { useState } from "react";
import "./SeatSelection.css";
function SeatSelection({ event }) {

  const totalSeats = 20;

  const [selectedSeat, setSelectedSeat] = useState(null);

  const seats = Array.from({ length: totalSeats }, (_, i) => i + 1);

  const selectSeat = (seatNumber) => {
    setSelectedSeat(seatNumber);
  };

  const confirmBooking = () => {
    if (selectedSeat === null) {
      alert("Please select a seat first!");
      return;
    }

    alert(
      `Ticket booked for ${event.name}\nSeat Number: ${selectedSeat}`
    );
  };

  return (
    <div style={{ marginTop: "20px" }}>

      <h4>Select Seat</h4>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 60px)",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >

        {seats.map((seat) => (
          <button
            key={seat}
            onClick={() => selectSeat(seat)}
            style={{
              padding: "10px",
              backgroundColor:
                selectedSeat === seat ? "green" : "lightgray",
              border: "1px solid black",
              cursor: "pointer",
            }}
          >
            {seat}
          </button>
        ))}

      </div>

      <button onClick={confirmBooking}>
        Confirm Booking
      </button>

    </div>
  );
}

export default SeatSelection;