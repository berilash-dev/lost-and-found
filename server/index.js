// 1. Import the Express library
const express = require("express");

// 2. Create the app (our server)
const app = express();

// 3. A "route": when someone visits /api/health, send back a message
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Lost & Found API running" });
});

// 4. Start the server on port 5000
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
