import {type Request,type Response } from "express"

export const registerUser = async (req:Request, res:Response ) => {
    
    res.json({
        "message": "user registered"
    })
}