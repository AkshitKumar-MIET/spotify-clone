import type { NextFunction, Request, Response } from "express"
import jwt, { type JwtPayload } from "jsonwebtoken"
import { User, type IUser } from "../models/user.js"

export interface AuthenticatedRequest extends Request {
    user?: IUser | null
}

const isAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const token = req.headers.token as string

        if(!token){
            res.status(403).json({
                message: "Please login"
            })
            return
        }

        const decoded = (jwt.verify(token, process.env.JWT_SECRET as string)) as JwtPayload

        if(!decoded || !decoded._id){
            res.status(403).json({
                message: "Invalid token"
            })
            return
        }

        const userId = decoded._id

        const user = await User.findById(userId).select("-password")

        if(!user){
            res.status(403).json({
                message: "user not found"
            })
            return
        }

        req.user = user
    } catch (error) {
        res.status(403).json({
            message: "Please login"
        })
    }
}

export default isAuth