import mongoose from "mongoose";

export const connectDb = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log(error + "Connection in Database Failed");
    process.exit(1);
  }
};
