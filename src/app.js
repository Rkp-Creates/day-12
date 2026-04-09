const express = require("express")
const authRouter = require("./routes/auth.routes")
const cookieParser = require("cookie-parser")
const app = express()

app.use(express.json())    //middleware,   //express.json se hum request.body me data ko read kr pate hain
app.use(cookieParser())

app.use("/api/auth", authRouter)

module.exports = app

