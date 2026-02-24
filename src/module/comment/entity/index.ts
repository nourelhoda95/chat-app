import { ObjectId } from "mongoose";
import { IAttachment, IReaction } from "../../../utiliti";

export class Comment {
   userId!: ObjectId;
    content!: string;
    postId!: ObjectId;
    parentIds!: ObjectId;
    attachments?: IAttachment;
    reactions!: IReaction[];
    mentions?: ObjectId[];
    
}