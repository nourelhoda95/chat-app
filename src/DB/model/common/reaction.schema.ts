import { Schema } from "mongoose";
import { IReaction, REACTION } from "../../../utiliti";

 export const reactionSchema = new Schema<IReaction>({
  reaction:{
    type:Number,
  enum:REACTION,
  set: (value)=> Number(value) ,

  // required:[true , 'null not allowed'],
},
    userId:{
   type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
      
      
    },
},{timestamps:true},
);
// reactionSchema.index({userId:1}, {unique:true});