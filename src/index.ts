import {log} from "console";                            
import express from "express";
import { config } from "dotenv";
config();
import {Server} from "socket.io";
import {bootstrap} from "./app.controller";
import cors from "cors";


const app = express();

app.use(cors({origin:"*"}));
const port = 3000;
bootstrap(app , express);

const server = app.listen(port, () => {
    log(`server is running on port ${port}`);
  
});
const io = new Server(server,{cors:{origin:"*"}});

io.on("connection",(socket)=>{
    console.log(socket.id);
})
