import { Router } from "express";
import { protectRoute, requireAdmin } from "../middleware/auth.middleware.js";
import {
  createAlbum,
  deleteAlbum,
  deleteSong,
  checkAdmin,
} from "../controllers/admin.controller.js";

const router = Router();

router.use(protectRoute, requireAdmin);

router.get("/check", checkAdmin);
router.post("/albums", createAlbum);
router.delete("/songs/:id", deleteSong);
router.delete("/albums/:id", deleteAlbum);

export default router;
