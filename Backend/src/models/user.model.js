const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username already exists"],
    required: true,
  },

  email: {
    type: String,
    unique: [true, "account already exists with this email address"],
    required: true,
  },
  password: {
    type: String,
    required: true,
  }
  })

const userModel = mongoose.model("User", UserSchema)
module.exports = userModel