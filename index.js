import express from "express";
import cors from "cors"

import dotenv from "dotenv";
import connectDatabase from "./Config/Database.js";
import userRoute from "./Routes/userRoute.js"
import taskRoute from "./Routes/taskroute.js"

dotenv.config({
  path: "./.env",
});

const app = express();
connectDatabase()

const PORT = process.env.PORT;

app.use(express.json())
app.use(cors())

app.use("/api/v1",userRoute )
app.use("/api/v1",taskRoute)

//health check or server 

app.get("/health", (req, res) => {
  res.send("health check");
});



app.listen(PORT, () => {
  console.log(`Server is up and running at port ${PORT}`);
});
