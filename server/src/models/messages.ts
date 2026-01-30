import mongoose from "mongoose";


const messageSchema = new mongoose.Schema(
    {
        chatId: {type: mongoose.Schema.Types.ObjectId, ref: 'Chats', required: true, index: true},
        senderId: {type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true},
        messageText: {type: String, required: true, trim: true},
    },
    {timestamps: true}
);

export const Messages = mongoose.model('Messages', messageSchema);