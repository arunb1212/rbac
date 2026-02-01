import { user } from "../Models/user_model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export const registerUser = async(req, res) => {
    const { name, email, password,role } = req.body;
   try {
    if(!name || !email || !password || !role){
        return res.status(400).json({ message: "All fields are required" });
    }
    const isexist = await user.findOne({ email });
    if(isexist){
        return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await user.create({ name, email, password: hashedPassword, role });
    return res.status(201).json({ message: `user ${name} registered successfully`, user: newUser })    
   } catch (error) {
    return res.status(500).json({ message: error.message });
   }
    
}


export const login=async(req,res)=>{
const{email,password}=req.body;
try {
    if(!email || !password){
        return res.status(400).json({ message: "All fields are required" });
    }      

    const userexist=await user.findOne({email});
    if(!userexist){
        return res.status(400).json({ message: "User does not exist" });
    }
    const isPasswordMatch=await bcrypt.compare(password,userexist.password);
    if(!isPasswordMatch){
        return res.status(400).json({ message: "Invalid credentials" });
    }
    const token=jwt.sign({id:userexist._id, role:userexist.role},process.env.JWT_SECRET,{expiresIn:"1h"});
    console.log(token);
    res.cookie("token",token)
    return res.status(200).json({ message: `welcome back ${userexist.name}`, user: userexist,token });
} catch (error) {
    return res.status(500).json({ message: error.message });
}
}