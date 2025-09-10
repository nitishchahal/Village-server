// routes/userRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

/**
 * GET /api/users/me
 * Return profile for logged-in user (user or head)
 */
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate({
        path: "villages",
        select: "name location inviteCode", // include inviteCode
      });

    if (!user) return res.status(404).json({ message: "User not found" });

    // Map villages to include joinedViaInvite flag
    const villagesWithInviteFlag = user.villages.map((v) => ({
      _id: v._id,
      name: v.name,
      location: v.location,
      joinedViaInvite: !!v.inviteCode, // if inviteCode exists, mark as joined via invite
    }));

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      bio: user.bio,
      villages: villagesWithInviteFlag,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * PATCH /api/users/me
 * Update Profile (avatar, bio) for any user/head
 */
router.patch("/me", protect, async (req, res) => {
  try {
    const { avatar, bio } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (avatar) user.avatar = avatar;
    if (bio) user.bio = bio;

    await user.save();

    // Map villages to include joinedViaInvite flag
    const villagesWithInviteFlag = user.villages.map((v) => ({
      _id: v._id,
      name: v.name,
      location: v.location,
      joinedViaInvite: !!v.inviteCode,
    }));

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      bio: user.bio,
      villages: villagesWithInviteFlag,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
