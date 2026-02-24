import { Server as IOServer, Socket } from "socket.io";
import { Server as HTTPServer } from "node:http";

import { socketAuth } from "./middleware";
import { sendMessage } from "./chat";

const connectedUsers= new Map<string,string>();

export const initSocket = (server: HTTPServer) => {
  const io = new IOServer(server, { cors: { origin: "*" } });

  io.use(socketAuth);
  io.on("connection", (socket: Socket) => {
    connectedUsers.set(socket.data.user.id,socket.id);
    console.log({connectedUsers});
    socket.on("send-message",sendMessage(socket,io,connectedUsers));


});
};
