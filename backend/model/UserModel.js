import mongoose, { Schema } from "mongoose";

const UserModel = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    username: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
});

export default mongoose.model("User", UserModel);