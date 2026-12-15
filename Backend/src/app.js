
const express = require("express");
const cors = require("cors");

const foodRoutes = require("./routes/foodRoutes");
const priceRoutes = require("./routes/priceRoutes");
const locationRoutes = require("./routes/locationRoutes");
const salesRoutes = require("./routes/salesRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const startTime = Date.now();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(
  express.json({
    limit: process.env.JSON_LIMIT || "100kb",
  })
);

app.get("/", (request, response) => {
  response.send("Thai Spring Rolls Backend is running!");
});

app.get("/api/health", (request, response) => {
  response.json({
    status: "OK",
    message: "Backend is working correctly",
    timestamp: new Date().toISOString(),
    uptime: Math.floor((Date.now() - startTime) / 1000),
  });
});

app.use("/api/food", foodRoutes);
app.use("/api/prices", priceRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/sales", salesRoutes);

app.use((request, response) => {
  response.status(404).json({
    status: "error",
    message: "Route not found",
    timestamp: new Date().toISOString(),
  });
});

app.use(errorHandler);

module.exports = app;
