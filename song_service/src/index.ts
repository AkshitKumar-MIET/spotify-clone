import express from "express"
import dotenv from "dotenv"
import songRoutes from "./routes/song.js"

dotenv.config()

const app = express()

app.use("/api/v1", songRoutes)

app.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`)
})