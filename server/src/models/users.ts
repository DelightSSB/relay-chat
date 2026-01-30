import mongoose from "mongoose";

const usersSchema = new mongoose.Schema(
    {
        displayName: { type: String, required: true},
        avatarURL: {type: String, default: null},
    },
    {timestamps: true}
);

export const Users = mongoose.model('Users', usersSchema);