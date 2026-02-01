import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: String,
    role: {
        type: String,
        enum: ["admin", "user","manager"],
        default: "user"
    }

});

export const user = mongoose.model("User", userSchema);