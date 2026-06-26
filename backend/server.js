const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger");

const app = express();
const PORT = 5000;

// ===============================
// Middleware
// ===============================
app.use(logger);
app.use(cors());
app.use(express.json());

// ===============================
// Routes
// ===============================

// Test GET Route
app.get("/api/hello", (req, res) => {
  res.status(200).json({
    message: "Hello from backend!",
  });
});

// Test POST Route
app.post("/api/data", (req, res) => {
  const { name } = req.body;

  // Validate request body
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Name is required.",
    });
  }

  res.status(200).json({
    success: true,
    message: `Hello, ${name}! Data received successfully.`,
  });
});

// Default Route
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

// Handle Unknown Routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// ===============================
// Start Server
// ===============================
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});