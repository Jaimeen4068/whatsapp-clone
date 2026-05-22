const mongoose = require("mongoose");
const Message = require("./models/Message");

mongoose.connect("mongodb://localhost:27017/chatapp")
  .then(async () => {
    await Message.deleteMany({});
    console.log("All messages deleted");
    process.exit();
  });