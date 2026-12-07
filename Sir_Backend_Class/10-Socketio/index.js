const express = require("express")
const http = require("http")
const { Server } = require("socket.io")

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.get("/",(req,res)=>{
    res.render("index.ejs")
})
//socket io connection
io.on("connection",(socket)=>{
    console.log("user connected",socket.id)

    socket.on("chat message",(msg)=>{
        io.emit("chat message",msg) //send to message
    })
    socket.on("disconnect",()=>{
        console.log("user disconnected",socket.id)
    })
})

server.listen(9800,()=>{
    console.log("Server is Running on port 9800")
})