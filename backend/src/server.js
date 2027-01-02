import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import studentRoutes from "./routes/studentRoutes.js";
import connectToDB from "./config/db/connectDB.js";
const app = express();
connectToDB();

app.use(
  cors({
    origin: process.env.MODE == "development" ? true : process.env.FRONTEND_URL,
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send({
    success: true,
    message: "Server is Running...",
  });
});

app.use("/api/v1/student", studentRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is Running on Port ${PORT}...`);
});
