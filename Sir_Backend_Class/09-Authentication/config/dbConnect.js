const mongo=require("mongoose")
const url = process.env.MONGO_URL

mongo.connect(url).then(()=>{
    console.log("Db connected...")
}).catch(()=>{
    console.log("Db not connect!!")
})