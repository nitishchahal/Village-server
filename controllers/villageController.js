import crypto from "crypto";
import Village from "../models/Village.js";
import User from "../models/User.js";

// ---------------- CREATE VILLAGE ----------------
export const createVillage = async (req, res) => {
  try {
    const { name, population, location } = req.body;

    const village = await Village.create({
      name,
      population,
      location,
      head: req.user._id,
      members: [req.user._id], // ✅ head is first member
    });

    // assign head's village
    await User.findByIdAndUpdate(req.user._id, { village: village._id });

    // Include inviteCode in response
    res.status(201).json({
      message: "Village created successfully",
      village: {
        _id: village._id,
        name: village.name,
        inviteCode: village.inviteCode || "", // may be empty initially
      },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ---------------- GENERATE INVITE CODE ----------------
export const generateInvite = async (req, res) => {
  try {
    // find village where user is head
    const village = await Village.findOne({ head: req.user._id });
    if (!village)
      return res
        .status(404)
        .json({ message: "You are not a head of any village" });

    const code = crypto.randomBytes(6).toString("hex");
    village.inviteCode = code;
    await village.save();

    res.json({ message: "Invite code generated", inviteCode: code });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ---------------- JOIN VILLAGE BY CODE ----------------
export const joinByCode = async (req, res) => {
  try {
    const { code } = req.params;
    const village = await Village.findOne({ inviteCode: code });
    if (!village) return res.status(404).json({ message: "Invalid invite code" });

    // ✅ Check if already joined
    if (village.members.includes(req.user._id)) {
      return res
        .status(400)
        .json({ message: "You are already a member of this village" });
    }

    // Update user and village
    await User.findByIdAndUpdate(req.user._id, { village: village._id });
    village.members.push(req.user._id);
    await village.save();

    res.json({
      message: "Joined village",
      villageName: village.name,
      villageId: village._id,
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ---------------- GET ALL VILLAGES ----------------
export const listVillages = async (req, res) => {
  try {
    const villages = await Village.find().select(
      "name population location head inviteCode"
    );
    res.json(villages);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ---------------- GET SINGLE VILLAGE ----------------
export const getVillage = async (req, res) => {
  try {
    const v = await Village.findById(req.params.id).populate(
      "head",
      "name email"
    );
    if (!v) return res.status(404).json({ message: "Village not found" });
    res.json(v);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ---------------- GET VILLAGE MEMBERS ----------------
export const getVillageMembers = async (req, res) => {
  try {
    const village = await Village.findById(req.params.id).populate(
      "members",
      "name email role"
    );

    if (!village) return res.status(404).json({ message: "Village not found" });

    // Only head of this village or admin can see
    if (
      req.user.role !== "admin" &&
      village.head.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized to view members" });
    }

    res.json({ members: village.members });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
