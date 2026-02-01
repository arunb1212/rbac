import express from "express";
import mongoose from "mongoose"; 
import userRoutes from "./Routes/user_routes.js";
import roleRoutes from "./Routes/roleroutes.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();

const port=8000;

app.use(express.json());
app.use(cookieParser());
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/rbac");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

connectDB();
app.use("/api",userRoutes);
app.use("/api/access",roleRoutes);
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
