import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import database from "./app/config/database.js";
import taskRoutes from "./app/router/taskRoute.js";
import userRoute from "./app/router/userRoute.js";
import authRoute from "./app/router/authRoute.js";

dotenv.config();

const app = express();

//middleware
app.use(express.json());
app.use(cookieParser());

//authRoute
app.use("/auth", authRoute);
//userRoute
app.use("/users", userRoute);
//taskRoute
app.use("/tasks", taskRoutes);
//database
database();

//server
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`Server is runnig at ${PORT}`);
});

