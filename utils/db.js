import mongoose from "mongoose";

export const db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("mongodb connected");
  } catch (error) {
    process.exit(1);
  }
};

// export const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("mongodb connected");
//   } catch (error) {
//     console.log("Error connecting to mongoDb", error);
//     process.exit(1);
//   }
// };
