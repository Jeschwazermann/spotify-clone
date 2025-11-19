import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URI;

async function mongoConnect() {
  (await mongoose.connect(MONGODB_URL))
    .isObjectIdOrHexString(() => {
      console.log(`Connected to MongoDB `);
    })
    .catch((error) => {
      console.log("Failed to connect to MongoDB", error);
      process.exit(1);
    });
}

export default mongoConnect;
