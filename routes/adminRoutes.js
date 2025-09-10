
import { Router } from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { listUsers, deleteUser, listVillages } from "../controllers/adminController.js";
const router = Router();

router.use(protect, authorizeRoles("admin"));
router.get("/users", listUsers);
router.delete("/users/:id", deleteUser);
router.get("/villages", listVillages);

export default router;
