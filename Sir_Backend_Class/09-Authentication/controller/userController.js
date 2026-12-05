const UserModel = require("../model/db")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

module.exports = {
    register: async (req, res) => {
        const user = await UserModel(req.body)
        user.password = await bcrypt.hash(req.body.password, 10) //10 ancrypt level
        try {
            const data = await user.save()
            return res.status(200).json({
                message: "REgistration Successful..",
                data: data
            })
        } catch (error) {
            return res.status(400).json({
                message: "Registration fail..."
            })
        }
    },

    loginuser: async (req, res) => {
        //check email and password is correct or not
        //create jwt token and send response to user
        try {
            const user = await UserModel.findOne({ email: req.body.email })
            if (!user) {
                return res.status(400).json({
                    message: "User not found"
                })
            }
            const isPassword = await bcrypt.compare(req.body.password, user.password)
            if (!isPassword) {
                return res.status(400).json(
                    {
                        message: "Password not match"
                    }
                )
            }
        } catch (error) {
            return res.status(400).json({
                message: "Login fail..."
            })
        }
    }
}  