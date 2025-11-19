import { Router } from "express";
import { authCallback } from "../controllers/auth.controller.js";

const router = Router();

router.post("/calback", authCallback);
export default router;
