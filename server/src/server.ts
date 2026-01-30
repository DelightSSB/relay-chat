import app from './app.js'; 
import {createServer} from 'http';
import {Server} from 'socket.io';
import socketSetup from './sockets/index.js';
import { connectDB } from './config/db.js';

const server = createServer(app);
const io = new Server(server,{
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});
socketSetup(io);
await connectDB();

server.listen(3000, () => {
    console.log(`Server is alive and well :)`)
});