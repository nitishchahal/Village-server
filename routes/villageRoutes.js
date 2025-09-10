import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { 
  createVillage,
  generateInvite,
  joinByCode,
  listVillages,
  getVillage,
  getVillageMembers
} from "../controllers/villageController.js";

const router = express.Router();

// Create a new village (head only)
router.post("/", protect, createVillage);

// Generate invite code (head only)
router.post("/generate-code", protect, generateInvite);

// Join village by invite code
router.post("/join/:code", protect, joinByCode);

// Get all villages
router.get("/", protect, listVillages);

// Get single village by ID
router.get("/:id", protect, getVillage);

// ✅ Get members of a village (only head/admin allowed)
router.get("/:id/members", protect, getVillageMembers);

export default router;
