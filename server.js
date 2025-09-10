import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import villageRoutes from "./routes/villageRoutes.js";
import queryRoutes from "./routes/queryRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js"; // normal users
import headRoutes from "./routes/headRoutes.js"; // village heads

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Simple health route
app.get("/", (req, res) => res.send("Village Enquiry API is running"));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/villages", villageRoutes);
app.use("/api/queries", queryRoutes);
app.use("/api/admin", adminRoutes);

// Profile routes
app.use("/api/users", userRoutes);          // normal user profile: /api/users/me
app.use("/api/users/head", headRoutes);     // head profile: /api/users/head/me

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

app.listen(PORT, () => console.log(`API running on port ${PORT}`));
