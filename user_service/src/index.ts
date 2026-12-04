import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import userRouter from "./routes/user.js"
import cors from "cors"

dotenv.config()

const connectDb = async () => {
    try {
        mongoose.connect(process.env.MONGODB_URI as string, {
            dbName: "Spotify_clone"
        })

        console.log("DB connected")
    } catch (error) {
        
    }
}

const app = express()

app.use(express.json())

app.use(cors())

app.use("api/v1", userRouter)

connectDb()
.then(
    () =>{
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on ${process.env.PORT}`)
        })
    }
)