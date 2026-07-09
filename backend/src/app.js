const express = require("express");
const cors = require("cors");
const app = express();
const pool = require("./config/database");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Book Tracker API is running."
  });
});

app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      success: true,
      serverTime: result.rows[0].now
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

const filmRoutes = require("./routes/filmRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

app.use("/api/films", filmRoutes);
app.use("/api/reviews", reviewRoutes);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found."
  });
});

module.exports = app;