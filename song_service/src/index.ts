import express from "express"
import dotenv from "dotenv"
import songRoutes from "./routes/song.js"
import redis from "redis"
import cors from "cors"

dotenv.config()

export const redisClient = redis.createClient({
    password: process.env.REDIS_PASSWORD as string,
    socket: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT)
    }
})

redisClient.connect()
.then(() => console.log("Connected to redis"))
.catch(console.error)

const app = express()

app.use(cors())

app.use("/api/v1", songRoutes)

app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`)
})