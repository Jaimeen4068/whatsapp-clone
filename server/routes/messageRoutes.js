const router = require("express").Router()
const Message = require("../models/Message")

router.post("/send",async(req,res)=>{

const newMessage = new Message({
sender:req.body.sender,
receiver:req.body.receiver,
text:req.body.text
})

const saved = await newMessage.save()

res.json(saved)

})

router.get("/:user1/:user2",async(req,res)=>{

const messages = await Message.find({

$or:[
{sender:req.params.user1,receiver:req.params.user2},
{sender:req.params.user2,receiver:req.params.user1}
]

})

res.json(messages)

})

module.exports = router