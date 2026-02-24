import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utiliti/token";
import { UserRepository } from "../DB";

import { NotFoundException } from "../utiliti";
import path from "path";
export const isAuthenticated = () =>{
  return async (req: Request, res: Response, next: NextFunction) => {
const token = req.headers.authorization as string;

const payload = verifyToken(token!);
const userRepository= new UserRepository();
const user = await userRepository.exist({_id:payload._id},{},{populate:[{path:"friends",select:"fullName firstName lastName"}]});
if(!user){
  throw new NotFoundException("user not found");

};
req.user = user;
next();
};

}
  