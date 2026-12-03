
import express from "express"
import connectDb from "./config/db.js"
import dotenv from "dotenv"
import route from "./routes/userRoutes.js"
import cors from "cors"
import comproute from "./routes/companyRoutes.js"
import regroute from "./routes/RegsiterRoute.js"
import appRoute from "./routes/applicationRoutes.js"
import cookieParser from "cookie-parser"

dotenv.config()

const app = express()

app.use(express.json({ limit: "5mb" }))
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173",
    "https://job-portal-with-backend.vercel.app",
    process.env.FRONTEND_URL
]
    .filter(Boolean)
    .map((origin) => origin.replace(/\/$/, ""))

app.use(cors({
    origin: (origin, callback) => {
        if (
            !origin ||
            allowedOrigins.includes(origin) ||
            (origin.startsWith("https://") && origin.endsWith(".vercel.app"))
        ) {
            callback(null, true)
        } else {
            callback(null, false)
        }
    },
    credentials: true
}))

// Database connection
app.use(async (req, res, next) => {
    try {
        await connectDb()
        next()
    } catch (error) {
        console.error("Database connection failed:", error)
        return res.status(500).json({
            message: "Database connection failed",
            error: error.message
        })
    }
})

app.get("/", (req, res) => {
    res.send("Hello this is the backend")
    console.log("something is cooking")
})

app.post("/create", (req, res) => {
    console.log(req.body)
    res.send("The user created sucessfully")
})

app.use("/api", route)
app.use("/api2", comproute)
app.use("/api3", regroute)
app.use("/api4", appRoute)

// Export app for Vercel
export default app

if (!process.env.VERCEL) {
    const port = process.env.PORT || 3000
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`)
    })
}
