// routes/headRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import Village from "../models/Village.js";

const router = express.Router();

// GET logged-in head profile
router.get("/me", protect, async (req, res) => {
  try {
    if (req.user.role !== "head") {
      return res.status(403).json({ message: "Not authorized as head" });
    }

    const head = await User.findById(req.user._id)
      .select("-password")
      .populate({
        path: "villagesUnderHead", // array of villages
        select: "name location users",
      });

    res.json(head);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
