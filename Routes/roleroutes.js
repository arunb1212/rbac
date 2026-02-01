import express from "express";
import { admin,manager,user } from "../Controller/roleaccess.js";
import { verifytoken } from "../Middleware/Authmiddleware.js";
import { authorize } from "../Middleware/Accessmiddleware.js";
const roleRouter = express.Router();


roleRouter.get("/admin",verifytoken,authorize("admin"),admin)
roleRouter.get("/manager",verifytoken,authorize("manager","admin"),manager)
roleRouter.get("/user",verifytoken,authorize("user","manager","admin"),user)


export default roleRouter