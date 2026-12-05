const express = require("express")
const bodyparser = require("body-parser")
const cors = require("cors")
const router = require("./router/userRouter")
require("dotenv").config()
require("./config/dbConnect")

const app=express()


app.use(bodyparser.json())
app.use(cors())
app.use("/api/v1",router)


app.listen(process.env.PORT,()=>{
    console.log("Port run on",process.env.PORT)
})
