const express = require("express")
const { registrationValid, loginValid } = require("../utils/userInputValidate")
const { register } = require("../controller/userController")
const router = express.Router()

router.get("/",(req,res)=>{
    res.send("Server is Running")
})
router.post("/registration",registrationValid,register)
router.post("/login",loginValid,(req,res)=>{
    res.send("Server is Running")
})
router.get("/admin",(req,res)=>{
    res.send("admin is Running")
})

module.exports=router