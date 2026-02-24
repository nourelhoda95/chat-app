import { ObjectId, Document } from "mongoose";
import { SYS_ROLE, GENDER, USER_AGENT, REACTION } from "../enum";
import { JwtPayload } from "jsonwebtoken";
export interface IAttachment{
id:string;
type:string;
url:string;
}

export interface IUser {
  firstName: string;
  lastName: string;
  fullName?: string;
  email: string;
  password: string;
  credentialUpdateAt: Date
phoneNumber?: string;
role:SYS_ROLE;
gender:GENDER;
userAgent:USER_AGENT;
otp?:string;
otpExpireAt?:Date;
isVerified?:boolean;

}

export interface  IUser{
  _id:ObjectId;
}


export interface IReaction{
userId:ObjectId;
reaction:REACTION;
}

export interface IPost{
  _id:ObjectId;
  userId:ObjectId;
  content:string;
  reactions:IReaction[];
  attachments?:IAttachment [];
}
  
export interface IComment{
  _id:ObjectId;
  userId:ObjectId;
  content:string;
  postId:ObjectId;
  parentIds:ObjectId[];
  attachments?:IAttachment;
  reactions:IReaction[];
  mentions?:ObjectId[];

}
export interface IMessage{

  readonly_id:ObjectId;
  content:string;
sender:ObjectId;
attachments?:IAttachment[];
reactions?:IReaction[];
} 
export interface IChat{
  readonly_id:ObjectId;
  users:ObjectId[];
  messages:IMessage[];
}



declare module "express"{
  interface Request {
    user?: IUser;
  }
}




export interface IPayload extends JwtPayload{
  _id:string;
  role:string;
}
  



export interface IAuthReq extends Request {
  user:IUser;
}


declare module "jsonwebtoken" {
  interface JwtPayload {
    _id:string;
    role:string;
  }
}
