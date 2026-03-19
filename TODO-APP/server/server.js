import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import todoRouter from "./routes/todoRoutes.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connectDb();
app.use("/api/todo", todoRouter);

app.listen(port, () => console.log(`Server is running on port ${port}`));
