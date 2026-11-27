const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const foodRoutes = require("./routes/foodRoutes");
const priceRoutes = require("./routes/priceRoutes");
const locationRoutes = require("./routes/locationRoutes");
const salesRoutes = require("./routes/salesRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (request, response) => {
  response.send("Thai Spring Rolls Backend is running!");
});

app.get("/api/health", (request, response) => {
  response.json({
    status: "OK",
    message: "Backend is working correctly",
  });
});

app.use("/api/food", foodRoutes);
app.use("/api/prices", priceRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/sales", salesRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
