const express=require("express")
const router = require("./router/OtpRouter")
require("dotenv").config()

const app=express()
app.use(express.json())

app.use("/api",router)

const port = process.env.PORT

app.listen(port,()=>{
    console.log("server run ",port)
})
