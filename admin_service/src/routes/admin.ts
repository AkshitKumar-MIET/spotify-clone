import {Router} from "express"
import { isAuth } from "../middlewares/isAuth.js"
import { addAlbum, addSong, addThumbnail, deleteAlbum, deleteSong } from "../controllers/admin.js"
import uploadFile from "../middlewares/multer.js"

const router = Router()

router.post("/album/new", isAuth, uploadFile, addAlbum)
router.post("/song/new", isAuth, uploadFile, addSong)
router.post("/song/:id", isAuth, uploadFile, addThumbnail)
router.delete("/album/:id",isAuth, deleteAlbum)
router.delete("/song/:id", isAuth, deleteSong)

export default router