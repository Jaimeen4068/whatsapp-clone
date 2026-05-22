require("dotenv").config()

const express = require("express")
const http = require("http")
const cors = require("cors")
const mongoose = require("mongoose")
const {Server} = require("socket.io")

const authRoutes = require("./routes/authRoutes")
const messageRoutes = require("./routes/messageRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB Connected"))

app.use("/api/auth",authRoutes)
app.use("/api/messages",messageRoutes)

const server = http.createServer(app)

const io = new Server(server,{
cors:{
origin:"http://localhost:3000"
}
})

let users = {}

io.on("connection",(socket)=>{

console.log("User connected",socket.id)

socket.on("join",(userId)=>{
users[userId]=socket.id
})

socket.on("sendMessage",(data)=>{

const receiverSocket = users[data.receiver]

if(receiverSocket){
io.to(receiverSocket).emit("receiveMessage",data)
}

})

socket.on("typing",(data)=>{

const receiverSocket = users[data.receiver]

if(receiverSocket){
io.to(receiverSocket).emit("typing",data)
}

})

socket.on("disconnect",()=>{
console.log("User disconnected")
})

})

server.listen(process.env.PORT,()=>{
console.log("Server running on port",process.env.PORT)
})