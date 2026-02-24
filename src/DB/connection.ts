import mongoose from "mongoose";
import { devconfig } from "../config/env/dev.config";

export const connectDB = async () => {
await mongoose.connect(devconfig.DB_URL as string)
.then(()=>{
  console.log("DB connected successfully");

}).catch((err)=>{
  console.log("fail to connect to DB ",err);
});

    
};