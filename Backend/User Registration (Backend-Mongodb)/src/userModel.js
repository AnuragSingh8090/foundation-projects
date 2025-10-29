import mongoose from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/sastahacker");

const userSchema = mongoose.Schema({
  username: String,
  email: String,
  age: Number,
  profile: String,
  gender: String,
  authority: String,
});

const User = mongoose.model("User", userSchema, "users");

export default User;
