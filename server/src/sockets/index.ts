import { Server } from "socket.io";
import chatEventHandlers from "./chat.socket.js";

const socketSetup = (io: Server) => {
io.on('connection', socket => {
    console.log(`User connected: ${socket.id}`)
    chatEventHandlers(io, socket);
})}

export default socketSetup;