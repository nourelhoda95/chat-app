import { Server, Socket } from "socket.io";
import { ChatRepository, MessageRepository } from "../../DB";
import { ObjectId } from "mongodb";

interface ISendMessage{
  message:string;
  destId:string;
}
export const sendMessage =  (socket : Socket,io:Server,connectedUsers: Map<string,string>) => {
      connectedUsers.delete(socket.data.user.id);
      console.log({connectedUsers});
    return async(data:ISendMessage) => 
    {
        
        const destSocket = connectedUsers.get(data.destId);
        if (destSocket) {
          socket.emit("success-message", data);
          io.to(destSocket).emit("received-message", data);
          const messageRepo = new MessageRepository();
          const sender = socket.data.user.id;
          
          const createdMessage =await messageRepo.create({
            content:data.message,
            sender,
            
          });
          const chatRepo = new ChatRepository();
          const chat = await chatRepo.getOne({
            users:{$all: [sender ,data.destId]},
          });
if(!chat){
  await chatRepo.create({
    users:[sender ,data.destId],
    messages:[createdMessage._id as unknown as ObjectId],
  });
}else{
  await chatRepo.update({
    _id:chat._id,

  },{
    $push:{messages:createdMessage._id as unknown as ObjectId}
  })

}

        }
      };

    
}