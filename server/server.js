const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")

const connectDB = require("./config/db")

dotenv.config()

const app = express()

connectDB()   // IMPORTANT

app.use(cors({
  origin: "http://localhost:5175",
  credentials: true
}))
app.use(express.json())

app.use("/users", require("./routes/userRoutes"))
app.use("/customers", require("./routes/customerRoutes"))
app.use("/cases", require("./routes/caseRoutes"))

app.get("/", (req, res) => {
    res.send("CRM Backend Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})