import mongoose from "mongoose";
import config from "../config/config.js";

async function connectDB() {
  try {
    console.log(config.MONGO_URI);
    await mongoose.connect(config.MONGO_URI);
    console.log("Connected to the database");
  } catch (error) {
    console.error("Error connecting to the db.", error);
  }
}

export default connectDB;
