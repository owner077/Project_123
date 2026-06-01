import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await User.findOne({ username: "admin" });
  if (existing) {
    console.log("User already exists");
  } else {
    await User.create({ username: "admin", password: "admin123" });
    console.log("User created: admin / admin123");
  }
  await mongoose.disconnect();
};

seed();
