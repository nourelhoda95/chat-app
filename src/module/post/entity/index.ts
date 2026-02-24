import { ObjectId } from "mongoose";
import { IReaction , IAttachment } from "../../../utiliti";

export class Post {
userId?: ObjectId;
content?: string;
reactions?: IReaction[];
attachments?:IAttachment[];
};