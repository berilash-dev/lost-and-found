// Load secrets from .env (must be the first line)
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Lets the server read JSON data sent by the frontend
app.use(express.json());

// Test route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Lost & Found API running" });
});
app.use("/api/auth", require("./routes/authRoutes"));

// Connect to MongoDB first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ MongoDB connection failed:", err.message);
  });