import express from "express";
const userRouter = express.Router();
import { registerUser,login } from "../Controller/user_controller.js";

userRouter.post("/register", registerUser);
userRouter.post("/login", login);

export default userRouter;