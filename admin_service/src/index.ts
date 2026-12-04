import express from "express"
import dotenv from "dotenv"
import { sql } from "./config/db.js"
import adminRoutes from "./routes/admin.js"
import cloudinary from "cloudinary"
import redis from "redis"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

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

cloudinary.v2.config({
    cloud_name: process.env.CLOUD_NAME as string,
    api_key: process.env.CLOUD_API_KEY as string,
    api_secret: process.env.CLOUD_API_SECRET as string
})

async function initDB(){
    try {
        await sql`
        CREATE TABLE IF NOT EXISTS albums(
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            decription VARCHAR(255) NOT NULL,
            thumbnail VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        `

        await sql`
        CREATE TABLE IF NOT EXISTS albums(
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            decription VARCHAR(255) NOT NULL,
            thumbnail VARCHAR(255),
            audio VARCHAR(255) NOT NULL,
            album_id INTEGER REFERENCES albums(id) ON DELETE SET NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        `

        console.log("database initialized successfully")
    } catch (error) {
        console.log("Error initDb", error)
    }
}

app.use("/api/v1", adminRoutes)

initDB().then(() => {
    app.listen(process.env.PORT, () => {
    console.log(`admin server is running on port ${process.env.PORT}`)
    })
})