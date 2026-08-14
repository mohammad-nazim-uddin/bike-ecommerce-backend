import express from "express";
import AllRoutes from "./routes/index.js";
const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use('/api/v1', AllRoutes)

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
}  )    