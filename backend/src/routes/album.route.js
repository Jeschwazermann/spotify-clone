import { Router } from "express";

const router = Router();

router.get("/", getAllAlbums);
routwe.get("/:albumId", getAlbumById);

export default router;
