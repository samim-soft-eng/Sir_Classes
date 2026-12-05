
const mongo = require("mongoose")
const mongoSchema=mongo.Schema({
    name:String,
    email:String,
    password:String
})
const mongoModel=mongo.model("samimAuth",mongoSchema)

module.exports=mongoModel