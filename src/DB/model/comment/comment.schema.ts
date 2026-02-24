import { Schema } from "mongoose";
import { IComment } from "../../../utiliti";
import { reactionSchema } from "../common";
export const commentSchema = new Schema<IComment>({
  userId:{
    type:Schema.Types.ObjectId,
    ref:"User",
    required:true,
  },
  postId:{
    type:Schema.Types.ObjectId,
    ref:"Post",
    required:true,
  },
  parentIds:[{
    type:Schema.Types.ObjectId,
    ref:"Comment",
  }],
  content:{
    type:String,
    reactions:[reactionSchema],
    required:true,
    trim:true,
    minlength:6,
    maxlength:1000,
  },
    attachments:[{
    type:Schema.Types.ObjectId,
    ref:"Attachment"
  }],
  mentions:[{
    type:Schema.Types.ObjectId,
    ref:"User"
  }],
},
{
  timestamps:true, toJSON:{virtuals:true}, toObject:{virtuals:true}
}
);
commentSchema.virtual("replies", {
  ref:"Comment",
  localField:"_id",
  foreignField:"parentIds",
});

commentSchema.pre('deleteOne', async function(next){
  const filter= this.getFilter();
  const replies = await this.model.find({parentIds:filter._id});
  if(replies.length){
    for(const reply of replies){
      await this.model.deleteOne({_id:reply._id});
    }
  }
  next();
});
