const express=require("express")
const sendOtp = require("../controller/OtpController")
const router=express.Router()

router.get("/",(req,res)=>{
    res.send("Hello")
})

router.post("/otp",sendOtp)


module.exports=router