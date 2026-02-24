import { number } from "zod";
import { IPost, IReaction, REACTION } from "../../../utiliti";
import {Schema} from "mongoose";
import { reactionSchema } from "../common";
import { Comment } from "../comment/comment.model";






export const PostSchema = new Schema<IPost>({
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    content:{
        type:String,
        // required:function (this:IPost) {
        //   if (this.attachments?.length) return false;
        //   return true;
        // },
        trim:true,
        minlength:6,
        maxlength:1000
    },
    reactions: [reactionSchema],
    attachments:[{
        type:Schema.Types.ObjectId,
        ref:"Attachment"
    }]
},
{
    timestamps:true , toJSON:{virtuals:true},toObject:{virtuals:true}
}
);

PostSchema.virtual("comments",{
    ref:"Comment",
    localField:"_id",
    foreignField:"postId"
});



PostSchema.pre("deleteOne", async function(next){
    // const filter =  typeof this.getFilter == "function" ? this.getFilter():{};
    // const firstLayer = await Comment.find({postId:filter._id , parentIds:null});
    // if(firstLayer.length){
    //     for(const comment of firstLayer){
    //         await Comment.deleteOne({_id:comment._id});
    //     }
    // }
    
    // next();
    await Comment.deleteMany({postId:this.getFilter()._id});
    next();
})