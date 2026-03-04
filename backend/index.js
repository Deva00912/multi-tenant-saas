const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { registerRouter } = require("./Routes/Register/Register");
const { loginRouter } = require("./Routes/Login/Login");
const { featureFlagRouter } = require("./Routes/FeatureFlags/FeatureFlag");
const { FeatureFlag } = require("./Services/Models/FeatureFlagModel");
const { organisationRouter } = require("./Routes/Organisation/Organisation");
require("dotenv").config();

const app = express();
const corsOptions = {
  origin: "http://localhost:3000", // Your frontend URL
  credentials: true,
  optionsSuccessStatus: 200,
};

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
});

app.use(express.json());
app.use(cors(corsOptions));

// Set Content-Type for all responses
app.use((req, res, next) => {
  res.set("Content-Type", "application/json");
  next();
});

app.use("/register", registerRouter);
app.use("/login", loginRouter);
app.use("/featureFlags", featureFlagRouter);
app.use("/organisation", organisationRouter);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Error:", err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).json({
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
  })
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(process.env.PORT, () => {
  console.log(
    `Server running on port ${process.env.PORT} - http://localhost:${process.env.PORT}`,
  );
});
