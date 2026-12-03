import {Router} from "express"
import { loginUser, myProfile, registerUser } from "../controllers/user.js"
import isAuth from "../middlewares/isAuth.js"

const router = Router()

router.post("/user/register", registerUser)
router.post("/user/login", loginUser)
router.get("/user/me",isAuth, myProfile)

export default router
