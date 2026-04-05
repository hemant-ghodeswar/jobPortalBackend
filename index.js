import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./utils/db.js";

dotenv.config();
const app = express();
const allowedOrigins = ["http://localhost:5173"];
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.get("/", (req, res) => {
  res.status(200).json({ message: "i am home page" });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  db();
  console.log(`server is running at PORT ${PORT}`);
});
