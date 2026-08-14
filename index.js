import express from "express";
import AllRoutes from "./routes/index.js";
import mongoose from "mongoose";
import dotenv from "dotenv"
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use('/api/v1', AllRoutes)

mongoose.connect(process.env.MONGODB_URL).then(() =>{
    console.log("Connected to MongoDB");
})

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
}  )    