const twilio= require("twilio")
const generateotp=require("../generateotp/generateotp")
require("dotenv").config()

const client = twilio(
    process.env.TWILIO_SID_NUMBER,
    process.env.TWILIO_AUTH_TOKEN
)

const sendOtp=async(req,res)=>{
    try{
        const {phone}=req.body
        const otp = generateotp()
        await client.messages.create({
            from:process.env.TWILIO_WHATSAPP_NUMBER,
            to:`whatsapp:${phone}`,
            body:`your otp is ${otp}`
        })
        res.status(200).json({
            message:"otp send successfully",
            otp:otp
        })
    } catch (error) {
        return res.json({
            message:"otp not send",
            error:error
        })
    }
}
module.exports=sendOtp