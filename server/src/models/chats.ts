import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
    {
        members: [{type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true}],

        //sidebar fields
        chatPictureURL: {type: String, default: null},
        lastMessage: {type: String, deafult:''},
        lastMessageAt: {type: Date, default: null},
    },
    {timestamps: true}
);

export const Chats = mongoose.model('Chats', chatSchema)