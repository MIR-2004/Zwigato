import { io } from 'socket.io-client';
import { SOCKET_URL } from '../utils/constants.js';

let socket: any = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: true
    });
  }
  return socket;
};
export default getSocket;
