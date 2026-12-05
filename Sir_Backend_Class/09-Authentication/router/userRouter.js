const express = require("express")
const { registrationValid, loginValid } = require("../utils/userInputValidate")
const { register, loginuser, getEnsureAuth ,getAdmin} = require("../controller/userController")
const router = express.Router()

router.get("/",(req,res)=>{
    res.send("Server is Running")
})
router.post("/registration",registrationValid,register)

router.post("/login",loginValid,loginuser)

router.get("/admin",getEnsureAuth,getAdmin)

module.exports=router