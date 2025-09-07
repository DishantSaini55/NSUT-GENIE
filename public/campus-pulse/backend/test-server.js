const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5001; // Use different port to avoid conflicts

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get("/api/test", (req, res) => {
  console.log("🧪 Test endpoint hit!");
  res.json({ success: true, message: "Backend API is working!" });
});

// Test POST endpoint
app.post("/api/test-post", (req, res) => {
  console.log("📝 POST test endpoint hit!");
  console.log("Body:", req.body);
  res.json({ success: true, message: "POST request received!", data: req.body });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Test server running on port ${PORT}`);
  console.log(`📍 Test it at: http://localhost:${PORT}/api/test`);
});
