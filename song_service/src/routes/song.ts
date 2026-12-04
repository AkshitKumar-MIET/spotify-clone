import { Router } from "express";
import { getAllAlbums, getAllSongsOfAlbum, getSingleSong } from "../controllers/song.js";

const router = Router()

router.get("/album/all", getAllAlbums)
router.get("/song/all", getAllSongsOfAlbum)
router.get("/album/:id", getAllSongsOfAlbum)
router.get("/album/:id", getSingleSong)
export default router