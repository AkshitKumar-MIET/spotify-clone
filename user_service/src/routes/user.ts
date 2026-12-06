import {Router} from "express"
import { addToPlaylist, loginUser, myProfile, registerUser } from "../controllers/user.js"
import isAuth from "../middlewares/isAuth.js"

const router = Router()

router.post("/user/register", registerUser)
router.post("/user/login", loginUser)
router.get("/user/me",isAuth, myProfile)
router.get("/song/:id", isAuth, addToPlaylist)

export default router
