require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;
const { spawn } = require("child_process");
const bodyParser = require("body-parser");
const { createAndDeployAgent } = require("./deploy-agent");

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(morgan("combined")); // Logging
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(bodyParser.json());

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Simple Express App!",
    status: "success",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/users", (req, res) => {
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com" },
  ];

  res.json({
    message: "Users retrieved successfully",
    data: users,
    count: users.length,
  });
});

app.post("/api/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required",
      status: "error",
    });
  }

  const newUser = {
    id: Date.now(), // Simple ID generation
    name,
    email,
  };

  res.status(201).json({
    message: "User created successfully",
    data: newUser,
  });
});

app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  if (isNaN(userId)) {
    return res.status(400).json({
      message: "Invalid user ID",
      status: "error",
    });
  }

  // Mock user data
  const user = {
    id: userId,
    name: `User ${userId}`,
    email: `user${userId}@example.com`,
  };

  res.json({
    message: "User retrieved successfully",
    data: user,
  });
});

app.post("/create-agent", async (req, res) => {
  const { agentName } = req.body;
  if (!agentName) {
    return res.status(400).json({ error: "agentName is required" });
  }

  try {
    await createAndDeployAgent(agentName);
    res.json({
      success: true,
      message: `Agent ${agentName} created and deployed successfully`,
    });
  } catch (error) {
    console.error("Error creating agent:", error);
    res.status(500).json({ error: error.message });
  }
});

// Agent routes
const agentRoutes = require("./routes/agent");
app.use("/api/agent", agentRoutes);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    message: "Route not found",
    status: "error",
    path: req.originalUrl,
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong!",
    status: "error",
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal server error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌐 API base URL: http://localhost:${PORT}/api`);
});

module.exports = app;
