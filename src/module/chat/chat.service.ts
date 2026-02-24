import { ChatRepository } from "../../DB";
import { Request, Response } from "express";

class ChatService {
    private readonly chatRepository= new ChatRepository();
  
    getChat = async (req:Request , res:Response )=>{
      const { userId }=req.params;
const userLoginId = req.user?._id;
      const chat = await this.chatRepository.getOne({
        users:{$all: [userId ,userLoginId]},
        
      },{},{populate:[{path:"messages"}]});
      return res.json({message:"Done",success:true, data:{chat}})
        
    }
}
export default new ChatService();