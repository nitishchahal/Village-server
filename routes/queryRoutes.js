
import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createQuery, getVillageQueries, addComment, reactOnQuery, getComments } from "../controllers/queryController.js";

const router = Router();
router.post("/", protect, createQuery);
router.get("/village/:villageId", protect, getVillageQueries);
router.post("/:id/comment", protect, addComment);
router.get("/:id/comments", protect, getComments);
router.post("/:id/react", protect, reactOnQuery);
export default router;
