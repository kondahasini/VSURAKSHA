
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const threatRoutes = require("./routes/threatRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/threats", threatRoutes);
app.get("/", (req, res) => {
  res.send("Welcome to VSURAKSHA Backend!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "VSURAKSHA Backend is running"
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`VSURAKSHA server running on port ${PORT}`);
  });
}

startServer();
