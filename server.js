import express from "express";
import os from "os";

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Hello from load balancer",
    hostname: os.hostname(),
    port: PORT,
    timestamp: new Date().toISOString(),
    uptime: os.uptime(),
    freeMemory: os.freemem(),
    totalMemory: os.totalmem(),
    cpu: os.cpus(),
  });
});

app.get("/health", (req, res) => {
  res.json({
    message: "Healthy",
    timestamp: new Date().toISOString(),
  });
});

// Access environment variables
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

app.listen(PORT, () => {
  console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
});
