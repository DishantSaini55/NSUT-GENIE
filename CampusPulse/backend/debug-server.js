const express = require("express");
const cors = require("cors");

console.log("🚀 Starting debug server...");

const app = express();
const PORT = 5001; // Use different port

// Middleware
app.use(cors());
app.use(express.json());

console.log("✅ Middleware configured");

// Simple test route
app.get("/", (req, res) => {
  console.log("📝 Root route hit!");
  res.json({ success: true, message: "Debug server is working!" });
});

// Test API route
app.get("/api/test", (req, res) => {
  console.log("🧪 Test API route hit!");
  res.json({ success: true, message: "API is working!" });
});

// Contact form route (simplified)
app.post("/api/send-contact-form", (req, res) => {
  console.log("📧 Contact form route hit!");
  console.log("📝 Request body:", req.body);
  res.json({ success: true, message: "Contact form received!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎉 Debug server running on port ${PORT}`);
  console.log(`🌐 Test URL: http://localhost:${PORT}`);
  console.log(`🧪 API Test: http://localhost:${PORT}/api/test`);
});

console.log("📋 Server setup complete, waiting for connections...");
