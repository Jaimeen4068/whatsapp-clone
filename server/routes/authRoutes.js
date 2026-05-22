const router = require("express").Router()
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

router.post("/register",async(req,res)=>{

const salt = await bcrypt.genSalt(10)

const hashedPassword = await bcrypt.hash(
req.body.password,
salt
)

const newUser = new User({
username:req.body.username,
email:req.body.email,
password:hashedPassword
})

await newUser.save()

res.json("User registered")

})

router.post("/login",async(req,res)=>{

const user = await User.findOne({
email:req.body.email
})

if(!user) return res.status(404).json("User not found")

const validPassword = await bcrypt.compare(
req.body.password,
user.password
)

if(!validPassword)
return res.status(400).json("Wrong password")

const token = jwt.sign(
{id:user._id},
process.env.JWT_SECRET
)

res.json({
user,
token
})

})

router.get("/users",async(req,res)=>{

const users = await User.find()

res.json(users)

})

module.exports = router