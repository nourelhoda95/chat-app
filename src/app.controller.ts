import { NextFunction,  Express, Request, Response } from "express";
import { authRouter , userRouter, postRouter, commentRouter } from "./module";
import { connectDB } from "./DB";
import { AppError } from "./utiliti";
import {Server, Socket} from 'socket.io'
import cors from "cors";
import { chatRouter } from "./module/chat/chat.controller";

export function bootstrap(app: Express , express: any) {
  app.use(express.json());
  connectDB();
  const httpServer = app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
  const io = new Server(httpServer);
  io.on("connection", (socket: Socket) => {
    console.log(socket.id);
  });
  app.use(cors({origin:"*"}))
  app.use("/auth" , authRouter);
app.use("/user" , userRouter);
app.use("/post" , postRouter);

app.use("/comment" , commentRouter);

app.use("/chat" , chatRouter)




  app.use("/{*dummy}", (req:Request , 
    res:Response , next:NextFunction) => {
    return res.
    status(404).json({message:"invalid url", success:false});
  });
app.use((error:AppError , req :Request, res:Response, next:NextFunction)=>{
  return res.status(error.statusCode || 500)
  .json({message:error.message, success:false, errorDetails:error.errorDetails, 
    stack:error.stack,
  });
})
}



