const express = require ("express")
const app = express()
require('dotenv').config();
const cors = require("cors")
app.use(cors())
app.use(express.json())
const connectDB= require("./config/connectDB")
connectDB()
app.use("/api", require("./routes/routesPerson"))
const PORT= process.env.PORT
app.listen(PORT, ()=> console.log("my server is running on port ", PORT)

)
