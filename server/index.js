import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors"
import cookieParser from "cookie-parser"

import authRoute from "./routes/auth.routes.js"
import userRoute from "./routes/user.routes.js"
import rideRoute from "./routes/ride.routes.js"

const app = express()
const PORT = 8080

dotenv.config()

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true)
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Database Connected")
  } catch (error) {
    console.log("Database connection error:", error)
  }
}

//middlewares
app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
  })
)

app.use(cookieParser())
app.use(express.json())

app.use("/api/users", userRoute)
app.use("/api/auth", authRoute)
app.use("/api/rides", rideRoute)

app.use((err, req, res, next) => {
  const errorStatus = err.status || 500
  const errorMessage = err.message || "Something went wrong"

  return res.status(errorStatus).json({
    success: false,
    status: errorStatus,
    error: errorMessage,
  })
})

app.listen(PORT, () => {
  connectDB()
  console.log(`Connected to backend on PORT: ${PORT}`)
})