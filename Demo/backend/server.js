const express = require("express");
const cors = require("cors");
require("dotenv").config();

const eventRoutes = require("./routes/events");
const authRoutes = require("./routes/auth");
const bookingRoutes = require("./routes/bookings");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.use("/api/events", eventRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});