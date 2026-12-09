
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const threatRoutes = require("./routes/threatRoutes");
const organizationRoutes = require("./routes/organizationRoutes");
const organizationAdminRoutes = require("./routes/organizationAdminRoutes");
const intelligenceAdminRoutes = require("./routes/intelligenceAdminRoutes");
const intelligenceRoutes = require("./routes/intelligenceRoutes");
const simulationRoutes = require("./routes/simulationRoutes");
const learningRoutes = require("./routes/learningRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/threats", threatRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/organization-admin", organizationAdminRoutes);
app.use("/api/intelligence-admin", intelligenceAdminRoutes);
app.use("/api/intelligence", intelligenceRoutes);
app.use("/api/simulations", simulationRoutes);
app.use("/api/learning", learningRoutes);
// Root route
app.get("/", (req, res) => {
  res.send("Welcome to VSURAKSHA Backend!");
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "VSURAKSHA Backend is running"
  });
});

// Handle invalid API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// Server configuration
const PORT = process.env.PORT || 5000;

// Start server after database connection
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("MongoDB connected successfully!");
      console.log(`VSURAKSHA server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
