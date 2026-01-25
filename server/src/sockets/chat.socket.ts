import {Server, Socket} from 'socket.io';

const chatEventHandlers = (io: Server, socket: Socket) => {
    socket.on('send-message', (data: {message: string, sender: string}) => {
        io.emit('received-message', data);
});

}
export default chatEventHandlers;