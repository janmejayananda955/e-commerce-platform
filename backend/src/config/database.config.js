import mongoose from "mongoose";
import dns from "dns"

dns.setServers(["1.1.1.1","8.8.8.8"])

const connectDb = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI is not set in environment (.env)");
    }

    await mongoose.connect(uri, { family: 4 });
    console.log("Connected to database");
    return true;
  } catch (err) {
    console.error("Database connection failed", err.message);
    throw err; // fail fast to avoid Mongoose buffering timeouts
  }
};

export default connectDb;

